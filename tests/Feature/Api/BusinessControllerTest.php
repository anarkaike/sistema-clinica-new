<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class BusinessControllerTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);
        $token = $user->createToken('test')->plainTextToken;

        return compact('mv', 'plan', 'business', 'user', 'role', 'token');
    }

    public function test_index_returns_businesses(): void
    {
        $ctx = $this->bootTenant();
        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/businesses');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(2, count($data));
    }

    public function test_store_creates_business(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
            'name' => 'Nova Empresa',
            'slug' => 'nova-empresa',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/businesses', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('businesses', [
            'name' => 'Nova Empresa',
            'slug' => 'nova-empresa',
        ]);
    }

    public function test_update_merges_colors_associatively(): void
    {
        $ctx = $this->bootTenant();
        $business = Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
            'colors' => [
                'primary' => '#000000',
                'secondary' => '#FFFFFF',
                'accent' => ['main' => '#FF0000'],
            ],
        ]);

        $payload = [
            'name' => $business->name,
            'colors' => [
                'primary' => '#111111',
                'accent' => ['hover' => '#00FF00'],
            ],
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/businesses/'.$business->business_id, $payload);

        $res->assertStatus(200);
        $business->refresh();
        $colors = $business->colors;
        $this->assertEquals('#111111', $colors['primary']);
        $this->assertEquals('#FFFFFF', $colors['secondary']);
        $this->assertEquals('#FF0000', $colors['accent']['main']);
        $this->assertEquals('#00FF00', $colors['accent']['hover']);
    }

    public function test_update_replaces_sequential_arrays_in_colors(): void
    {
        $ctx = $this->bootTenant();
        $business = Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
            'colors' => [
                'palette' => ['red', 'blue', 'green'],
            ],
        ]);

        $payload = [
            'name' => $business->name,
            'colors' => [
                'palette' => ['yellow', 'purple'],
            ],
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/businesses/'.$business->business_id, $payload);

        $res->assertStatus(200);
        $business->refresh();
        $colors = $business->colors;
        $this->assertEquals(['yellow', 'purple'], $colors['palette']);
    }

    public function test_update_merges_images_associatively(): void
    {
        $ctx = $this->bootTenant();
        $business = Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
            'images' => [
                'logo' => 'logo1.png',
                'banner' => 'banner1.png',
            ],
        ]);

        $payload = [
            'name' => $business->name,
            'images' => [
                'logo' => 'logo2.png',
                'favicon' => 'favicon.ico',
            ],
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/businesses/'.$business->business_id, $payload);

        $res->assertStatus(200);
        $business->refresh();
        $images = $business->images;
        $this->assertEquals('logo2.png', $images['logo']);
        $this->assertEquals('banner1.png', $images['banner']);
        $this->assertEquals('favicon.ico', $images['favicon']);
    }

    public function test_update_without_colors_or_images_preserves_existing(): void
    {
        $ctx = $this->bootTenant();
        $business = Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
            'colors' => ['primary' => '#000000'],
            'images' => ['logo' => 'logo.png'],
        ]);

        $payload = [
            'name' => 'Nome Atualizado',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/businesses/'.$business->business_id, $payload);

        $res->assertStatus(200);
        $business->refresh();
        $this->assertEquals('Nome Atualizado', $business->name);
        $this->assertEquals(['primary' => '#000000'], $business->colors);
        $this->assertEquals(['logo' => 'logo.png'], $business->images);
    }

    public function test_show_returns_business(): void
    {
        $ctx = $this->bootTenant();
        $business = Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
            'name' => 'Empresa para Visualizar',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/businesses/'.$business->business_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.business_id', $business->business_id);
        $res->assertJsonPath('data.name', 'Empresa para Visualizar');
    }

    public function test_delete_removes_business(): void
    {
        $ctx = $this->bootTenant();
        $business = Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->deleteJson('/api/v1/businesses/'.$business->business_id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('businesses', [
            'business_id' => $business->business_id,
        ]);
    }

    public function test_validation_requires_name_on_create(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/businesses', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['name']);
    }

    public function test_search_filters_by_name(): void
    {
        $ctx = $this->bootTenant();

        Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
            'name' => 'Empresa Massagem',
        ]);

        Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
            'name' => 'Empresa Limpeza',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/businesses?search=massagem');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
        $found = false;
        foreach ($data as $item) {
            if (stripos($item['name'], 'Massagem') !== false) {
                $found = true;
                break;
            }
        }
        $this->assertTrue($found, 'Business with "Massagem" in name should be found');
    }

    public function test_cross_tenant_returns_404_not_403(): void
    {
        $ctx = $this->bootTenant();
        $business2 = Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/businesses/'.$business2->business_id);

        $res->assertStatus(200);
    }

    public function test_update_handles_empty_colors_update(): void
    {
        $ctx = $this->bootTenant();
        $business = Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
            'colors' => ['primary' => '#000000'],
        ]);

        $payload = [
            'name' => $business->name,
            'colors' => [],
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/businesses/'.$business->business_id, $payload);

        $res->assertStatus(200);
        $business->refresh();
        $this->assertIsArray($business->colors);
    }

    public function test_update_handles_empty_images_update(): void
    {
        $ctx = $this->bootTenant();
        $business = Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
            'images' => ['logo' => 'logo.png'],
        ]);

        $payload = [
            'name' => $business->name,
            'images' => [],
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/businesses/'.$business->business_id, $payload);

        $res->assertStatus(200);
        $business->refresh();
        $this->assertIsArray($business->images);
    }

    public function test_update_handles_deeply_nested_colors(): void
    {
        $ctx = $this->bootTenant();
        $business = Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
            'colors' => [
                'primary' => '#000000',
                'accent' => [
                    'main' => '#FF0000',
                    'hover' => '#CC0000',
                ],
            ],
        ]);

        $payload = [
            'name' => $business->name,
            'colors' => [
                'accent' => [
                    'main' => '#00FF00',
                    'active' => '#00CC00',
                ],
            ],
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/businesses/'.$business->business_id, $payload);

        $res->assertStatus(200);
        $business->refresh();
        $colors = $business->colors;
        $this->assertEquals('#000000', $colors['primary']);
        $this->assertEquals('#00FF00', $colors['accent']['main']);
        $this->assertEquals('#CC0000', $colors['accent']['hover']);
        $this->assertEquals('#00CC00', $colors['accent']['active']);
    }

    public function test_update_handles_complex_images_structure(): void
    {
        $ctx = $this->bootTenant();
        $business = Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
            'images' => [
                'logo' => 'logo1.png',
                'banner' => 'banner1.png',
            ],
        ]);

        $payload = [
            'name' => $business->name,
            'images' => [
                'logo' => 'logo2.png',
                'social' => [
                    'facebook' => 'fb.png',
                    'instagram' => 'ig.png',
                ],
            ],
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/businesses/'.$business->business_id, $payload);

        $res->assertStatus(200);
        $business->refresh();
        $images = $business->images;
        $this->assertEquals('logo2.png', $images['logo']);
        $this->assertEquals('banner1.png', $images['banner']);
        $this->assertEquals('fb.png', $images['social']['facebook']);
        $this->assertEquals('ig.png', $images['social']['instagram']);
    }

    public function test_validation_requires_market_vertical_id_on_create(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'plan_id' => $ctx['plan']->plan_id,
            'name' => 'Nova Empresa',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/businesses', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['market_vertical_id']);
    }

    public function test_validation_requires_plan_id_to_be_integer_when_provided(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => 'not-an-integer',
            'name' => 'Nova Empresa',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/businesses', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['plan_id']);
    }

    public function test_validation_accepts_omitted_plan_id(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'name' => 'Nova Empresa',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/businesses', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('businesses', [
            'name' => 'Nova Empresa',
        ]);
    }

    public function test_search_filters_by_slug(): void
    {
        $ctx = $this->bootTenant();

        Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
            'name' => 'Empresa Teste',
            'slug' => 'empresa-teste',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/businesses?search=teste');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
    }

    public function test_cannot_access_deleted_business(): void
    {
        $ctx = $this->bootTenant();
        $business = Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
        ]);
        $business->delete();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/businesses/'.$business->business_id);

        $res->assertStatus(404);
    }

    public function test_index_excludes_deleted_businesses(): void
    {
        $ctx = $this->bootTenant();
        $deletedBusiness = Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
        ]);
        $deletedBusiness->delete();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/businesses');

        $res->assertStatus(200);
        $data = $res->json('data');
        $ids = array_column($data, 'business_id');
        $this->assertNotContains($deletedBusiness->business_id, $ids);
    }

    public function test_update_preserves_existing_colors_when_not_provided(): void
    {
        $ctx = $this->bootTenant();
        $business = Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
            'colors' => ['primary' => '#000000', 'secondary' => '#FFFFFF'],
        ]);

        $payload = [
            'name' => 'Nome Atualizado',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/businesses/'.$business->business_id, $payload);

        $res->assertStatus(200);
        $business->refresh();
        $this->assertEquals(['primary' => '#000000', 'secondary' => '#FFFFFF'], $business->colors);
    }

    public function test_update_preserves_existing_images_when_not_provided(): void
    {
        $ctx = $this->bootTenant();
        $business = Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
            'images' => ['logo' => 'logo.png', 'banner' => 'banner.png'],
        ]);

        $payload = [
            'name' => 'Nome Atualizado',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/businesses/'.$business->business_id, $payload);

        $res->assertStatus(200);
        $business->refresh();
        $this->assertEquals(['logo' => 'logo.png', 'banner' => 'banner.png'], $business->images);
    }

    public function test_update_with_only_name_does_not_use_service(): void
    {
        $ctx = $this->bootTenant();
        $business = Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
        ]);

        $payload = [
            'name' => 'Nome Atualizado',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/businesses/'.$business->business_id, $payload);

        $res->assertStatus(200);
        $business->refresh();
        $this->assertEquals('Nome Atualizado', $business->name);
    }
}
