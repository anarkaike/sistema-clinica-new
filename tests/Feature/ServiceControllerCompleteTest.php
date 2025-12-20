<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\Membership;
use App\Models\Role;
use App\Models\Service;
use App\Models\ServiceCategory;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ServiceControllerCompleteTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->mv = \App\Models\MarketVertical::factory()->create();
        $this->plan = \App\Models\Plan::factory()->create();
        $this->business = Business::factory()->create([
            'market_vertical_id' => $this->mv->market_vertical_id,
            'plan_id' => $this->plan->plan_id,
        ]);
        $this->user = User::factory()->create();
        $this->role = Role::factory()->create();
        Membership::factory()->create([
            'user_id' => $this->user->id,
            'business_id' => $this->business->business_id,
            'role_id' => $this->role->role_id,
            'business_unit_id' => null,
        ]);
        $this->token = $this->user->createToken('test')->plainTextToken;
        $this->category = ServiceCategory::factory()->create([
            'business_id' => $this->business->business_id,
        ]);
    }

    protected function getAuthHeaders(): array
    {
        return [
            'Authorization' => 'Bearer '.$this->token,
            'X-Business-Id' => (string) $this->business->business_id,
        ];
    }

    public function test_can_list_services(): void
    {
        Service::factory()->count(5)->create([
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $this->category->service_categorie_id,
        ]);

        $response = $this->withHeaders($this->getAuthHeaders())
            ->getJson('/api/v1/services');

        $response->assertStatus(200);
        $response->assertJsonStructure([
            'data' => [
                '*' => [
                    'id',
                    'name',
                    'description',
                    'price',
                    'business_id',
                ],
            ],
        ]);
        $this->assertCount(5, $response->json('data'));
    }

    public function test_can_filter_services_by_business_id(): void
    {
        $otherBusiness = Business::factory()->create([
            'market_vertical_id' => $this->mv->market_vertical_id,
            'plan_id' => $this->plan->plan_id,
        ]);

        Service::factory()->create([
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $this->category->service_categorie_id,
            'name' => 'Service Business 1',
        ]);

        Service::factory()->create([
            'business_id' => $otherBusiness->business_id,
            'service_categorie_id' => $this->category->service_categorie_id,
            'name' => 'Service Business 2',
        ]);

        $response = $this->withHeaders($this->getAuthHeaders())
            ->getJson('/api/v1/services?business_id='.$this->business->business_id);

        $response->assertStatus(200);
        $services = collect($response->json('data'));
        $this->assertTrue($services->every(fn ($s) => $s['business_id'] === $this->business->business_id));
        $this->assertTrue($services->contains('name', 'Service Business 1'));
        $this->assertFalse($services->contains('name', 'Service Business 2'));
    }

    public function test_can_search_services_by_name(): void
    {
        if (config('database.default') === 'sqlite') {
            $this->markTestSkipped('SQLite não suporta ILIKE');
        }

        Service::factory()->create([
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $this->category->service_categorie_id,
            'name' => 'Massagem Relaxante',
        ]);

        Service::factory()->create([
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $this->category->service_categorie_id,
            'name' => 'Limpeza de Pele',
        ]);

        $response = $this->withHeaders($this->getAuthHeaders())
            ->getJson('/api/v1/services?search=Massagem');

        $response->assertStatus(200);
        $services = collect($response->json('data'));
        $this->assertTrue($services->contains('name', 'Massagem Relaxante'));
        $this->assertFalse($services->contains('name', 'Limpeza de Pele'));
    }

    public function test_can_search_services_by_description(): void
    {
        if (config('database.default') === 'sqlite') {
            $this->markTestSkipped('SQLite não suporta ILIKE');
        }

        Service::factory()->create([
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $this->category->service_categorie_id,
            'name' => 'Serviço A',
            'description' => 'Descrição com palavra-chave especial',
        ]);

        Service::factory()->create([
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $this->category->service_categorie_id,
            'name' => 'Serviço B',
            'description' => 'Outra descrição',
        ]);

        $response = $this->withHeaders($this->getAuthHeaders())
            ->getJson('/api/v1/services?search=palavra-chave');

        $response->assertStatus(200);
        $services = collect($response->json('data'));
        $this->assertTrue($services->contains('name', 'Serviço A'));
        $this->assertFalse($services->contains('name', 'Serviço B'));
    }

    public function test_can_create_service(): void
    {
        $payload = [
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $this->category->service_categorie_id,
            'name' => 'Novo Serviço',
            'description' => 'Descrição do serviço',
            'duration_minutes' => 60,
            'price' => 100.50,
            'price_promotional' => 90.00,
            'min_sessions' => 1,
            'max_sessions' => 5,
            'session_frequency_notes' => 'Semanal',
            'pre_service_recommendations' => 'Não comer antes',
            'post_service_recommendations' => 'Evitar sol',
            'is_active' => true,
            'is_package_only' => false,
        ];

        $response = $this->withHeaders($this->getAuthHeaders())
            ->postJson('/api/v1/services', $payload);

        $response->assertStatus(201);
        $response->assertJsonStructure([
            'data' => [
                'id',
                'name',
                'description',
                'price',
                'business_id',
            ],
        ]);
        $this->assertDatabaseHas('services', [
            'name' => 'Novo Serviço',
            'business_id' => $this->business->business_id,
            'price' => 100.50,
        ]);
    }

    public function test_can_update_service(): void
    {
        $service = Service::factory()->create([
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $this->category->service_categorie_id,
            'name' => 'Serviço Original',
            'price' => 100.00,
        ]);

        $payload = [
            'name' => 'Serviço Atualizado',
            'price' => 150.00,
        ];

        $response = $this->withHeaders($this->getAuthHeaders())
            ->putJson('/api/v1/services/'.$service->service_id, $payload);

        $response->assertStatus(200);
        $this->assertDatabaseHas('services', [
            'service_id' => $service->service_id,
            'name' => 'Serviço Atualizado',
            'price' => 150.00,
        ]);
    }

    public function test_can_partial_update_service(): void
    {
        $service = Service::factory()->create([
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $this->category->service_categorie_id,
            'name' => 'Serviço Original',
            'price' => 100.00,
            'description' => 'Descrição original',
        ]);

        $payload = [
            'price' => 120.00,
        ];

        $response = $this->withHeaders($this->getAuthHeaders())
            ->patchJson('/api/v1/services/'.$service->service_id, $payload);

        $response->assertStatus(200);
        $this->assertDatabaseHas('services', [
            'service_id' => $service->service_id,
            'name' => 'Serviço Original',
            'price' => 120.00,
            'description' => 'Descrição original',
        ]);
    }

    public function test_can_delete_service(): void
    {
        $service = Service::factory()->create([
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $this->category->service_categorie_id,
        ]);

        $response = $this->withHeaders($this->getAuthHeaders())
            ->deleteJson('/api/v1/services/'.$service->service_id);

        $response->assertStatus(200);
        $this->assertSoftDeleted('services', [
            'service_id' => $service->service_id,
        ]);
    }

    public function test_can_get_service_by_id(): void
    {
        $service = Service::factory()->create([
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $this->category->service_categorie_id,
            'name' => 'Serviço Específico',
        ]);

        $response = $this->withHeaders($this->getAuthHeaders())
            ->getJson('/api/v1/services/'.$service->service_id);

        $response->assertStatus(200);
        $response->assertJson([
            'data' => [
                'id' => $service->service_id,
                'name' => 'Serviço Específico',
            ],
        ]);
    }

    public function test_sync_returns_changed_and_deleted_services(): void
    {
        $service1 = Service::factory()->create([
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $this->category->service_categorie_id,
            'name' => 'Service 1',
            'updated_at' => now()->subHour(),
        ]);

        $service2 = Service::factory()->create([
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $this->category->service_categorie_id,
            'name' => 'Service 2',
            'updated_at' => now()->subMinute(),
        ]);

        $service3 = Service::factory()->create([
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $this->category->service_categorie_id,
            'name' => 'Service 3',
        ]);
        $service3->delete();

        $updatedSince = now()->subMinutes(30)->toIso8601String();

        $response = $this->withHeaders($this->getAuthHeaders())
            ->getJson('/api/v1/services/sync?business_id='.$this->business->business_id.'&updated_since='.$updatedSince);

        $response->assertStatus(200);
        $response->assertJsonStructure([
            'changed' => [
                '*' => ['id', 'name'],
            ],
            'deleted' => [
                '*' => ['id'],
            ],
            'serverTime',
        ]);

        $changed = collect($response->json('changed'));
        $deleted = collect($response->json('deleted'));

        $this->assertTrue($changed->contains('id', $service2->service_id));
        $this->assertFalse($changed->contains('id', $service1->service_id));
        $this->assertTrue($deleted->contains('id', $service3->service_id));
    }

    public function test_sync_respects_exclude_ids(): void
    {
        $service1 = Service::factory()->create([
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $this->category->service_categorie_id,
            'name' => 'Service 1',
        ]);

        $service2 = Service::factory()->create([
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $this->category->service_categorie_id,
            'name' => 'Service 2',
        ]);

        $response = $this->withHeaders($this->getAuthHeaders())
            ->getJson('/api/v1/services/sync?business_id='.$this->business->business_id.'&exclude_ids[]='.$service1->service_id);

        $response->assertStatus(200);
        $changed = collect($response->json('changed'));
        $this->assertFalse($changed->contains('id', $service1->service_id));
        $this->assertTrue($changed->contains('id', $service2->service_id));
    }

    public function test_cannot_access_services_from_other_business(): void
    {
        $otherBusiness = Business::factory()->create([
            'market_vertical_id' => $this->mv->market_vertical_id,
            'plan_id' => $this->plan->plan_id,
        ]);

        $service = Service::factory()->create([
            'business_id' => $otherBusiness->business_id,
            'service_categorie_id' => $this->category->service_categorie_id,
        ]);

        $response = $this->withHeaders($this->getAuthHeaders())
            ->getJson('/api/v1/services/'.$service->service_id);

        $response->assertStatus(404);
    }

    public function test_cannot_create_service_for_other_business(): void
    {
        $otherBusiness = Business::factory()->create([
            'market_vertical_id' => $this->mv->market_vertical_id,
            'plan_id' => $this->plan->plan_id,
        ]);

        $payload = [
            'business_id' => $otherBusiness->business_id,
            'service_categorie_id' => $this->category->service_categorie_id,
            'name' => 'Serviço Inválido',
            'duration_minutes' => 60,
            'price' => 100.00,
            'min_sessions' => 1,
            'max_sessions' => 1,
            'is_active' => true,
            'is_package_only' => false,
        ];

        $response = $this->withHeaders($this->getAuthHeaders())
            ->postJson('/api/v1/services', $payload);

        $response->assertStatus(403);
    }

    public function test_requires_authentication(): void
    {
        $response = $this->getJson('/api/v1/services');
        $response->assertStatus(401);
    }

    public function test_validation_requires_required_fields(): void
    {
        $payload = [
            'name' => 'Serviço',
        ];

        $response = $this->withHeaders($this->getAuthHeaders())
            ->postJson('/api/v1/services', $payload);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['business_id', 'duration_minutes', 'price', 'min_sessions', 'max_sessions', 'is_active', 'is_package_only']);
    }

    public function test_pagination_works(): void
    {
        Service::factory()->count(25)->create([
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $this->category->service_categorie_id,
        ]);

        $response = $this->withHeaders($this->getAuthHeaders())
            ->getJson('/api/v1/services?per_page=10');

        $response->assertStatus(200);
        $this->assertCount(10, $response->json('data'));
        $response->assertJsonStructure([
            'data',
            'links',
            'meta',
        ]);
    }
}
