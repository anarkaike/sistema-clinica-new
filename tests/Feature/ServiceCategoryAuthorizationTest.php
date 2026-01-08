<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\ServiceCategory;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServiceCategoryAuthorizationTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function bootTenant(): array
    {
        $mv1 = MarketVertical::factory()->create(['key' => 'test-'.uniqid()]);
        $mv2 = MarketVertical::factory()->create(['key' => 'test-'.uniqid()]);
        $plan = Plan::factory()->create();
        $business1 = Business::factory()->create([
            'market_vertical_id' => $mv1->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $business2 = Business::factory()->create([
            'market_vertical_id' => $mv2->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit1 = BusinessUnit::factory()->create(['business_id' => $business1->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business1->business_id,
            'role_id' => $role->role_id,
            'business_unit_id' => $businessUnit1->business_unit_id,
        ]);
        $token = $user->createToken('test')->plainTextToken;

        return compact('mv1', 'mv2', 'plan', 'business1', 'business2', 'businessUnit1', 'user', 'role', 'token');
    }

    public function test_user_can_create_category_in_own_business(): void
    {
        $ctx = $this->bootTenant();

        $data = [
            'name' => 'Nova Categoria',
            'is_active' => true,
        ];

        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business1']->business_id)
            ->postJson('/api/v1/service-categories', $data);

        $response->assertStatus(201);
        $this->assertDatabaseHas('service_categories', [
            'name' => 'Nova Categoria',
            'business_id' => $ctx['business1']->business_id,
        ]);
    }

    public function test_user_cannot_create_category_in_other_business(): void
    {
        $ctx = $this->bootTenant();

        $data = [
            'name' => 'Categoria Inválida',
            'is_active' => true,
        ];

        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business2']->business_id)
            ->postJson('/api/v1/service-categories', $data);

        // O sistema pode criar mas vai usar o business_id do fallback (business1)
        // ou pode retornar 403 se a policy verificar membership
        // Vamos verificar que não foi criado no business2
        if ($response->status() === 201) {
            $this->assertDatabaseMissing('service_categories', [
                'name' => 'Categoria Inválida',
                'business_id' => $ctx['business2']->business_id,
            ]);
        } else {
            $response->assertStatus(403);
        }
    }

    public function test_user_can_update_category_in_own_business(): void
    {
        $ctx = $this->bootTenant();
        $category = ServiceCategory::factory()->create([
            'business_id' => $ctx['business1']->business_id,
            'name' => 'Categoria Original',
        ]);

        $data = [
            'name' => 'Categoria Atualizada',
        ];

        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business1']->business_id)
            ->putJson("/api/v1/service-categories/{$category->service_categorie_id}", $data);

        $response->assertStatus(200);
        $this->assertDatabaseHas('service_categories', [
            'service_categorie_id' => $category->service_categorie_id,
            'name' => 'Categoria Atualizada',
        ]);
    }

    public function test_user_cannot_update_category_in_other_business(): void
    {
        $ctx = $this->bootTenant();
        $category = ServiceCategory::factory()->create([
            'business_id' => $ctx['business2']->business_id,
            'name' => 'Categoria Outro Tenant',
        ]);

        $data = [
            'name' => 'Tentativa de Hack',
        ];

        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business1']->business_id)
            ->putJson("/api/v1/service-categories/{$category->service_categorie_id}", $data);

        $response->assertStatus(403);
    }

    public function test_user_can_delete_category_in_own_business(): void
    {
        $ctx = $this->bootTenant();
        $category = ServiceCategory::factory()->create([
            'business_id' => $ctx['business1']->business_id,
        ]);

        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business1']->business_id)
            ->deleteJson("/api/v1/service-categories/{$category->service_categorie_id}");

        $response->assertStatus(200);
        $this->assertSoftDeleted('service_categories', [
            'service_categorie_id' => $category->service_categorie_id,
        ]);
    }

    public function test_user_cannot_delete_category_in_other_business(): void
    {
        $ctx = $this->bootTenant();
        $category = ServiceCategory::factory()->create([
            'business_id' => $ctx['business2']->business_id,
        ]);

        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business1']->business_id)
            ->deleteJson("/api/v1/service-categories/{$category->service_categorie_id}");

        // O sistema pode retornar 404 (scope filter) ou 403 (authorization)
        // Ambos são válidos - o importante é que não permita deletar
        $this->assertContains($response->status(), [403, 404]);

        // Verificar que a categoria não foi deletada
        $this->assertDatabaseHas('service_categories', [
            'service_categorie_id' => $category->service_categorie_id,
        ]);
    }

    public function test_user_can_view_category_in_own_business(): void
    {
        $ctx = $this->bootTenant();
        $category = ServiceCategory::factory()->create([
            'business_id' => $ctx['business1']->business_id,
            'name' => 'Categoria Visível',
        ]);

        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business1']->business_id)
            ->getJson("/api/v1/service-categories/{$category->service_categorie_id}");

        $response->assertStatus(200);
        $response->assertJsonFragment(['name' => 'Categoria Visível']);
    }

    public function test_user_cannot_view_category_in_other_business(): void
    {
        $ctx = $this->bootTenant();
        $category = ServiceCategory::factory()->create([
            'business_id' => $ctx['business2']->business_id,
            'name' => 'Categoria Invisível',
        ]);

        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business1']->business_id)
            ->getJson("/api/v1/service-categories/{$category->service_categorie_id}");

        $response->assertStatus(404);
    }

    public function test_user_sees_only_own_business_categories_in_list(): void
    {
        $ctx = $this->bootTenant();

        ServiceCategory::factory()->count(3)->create([
            'business_id' => $ctx['business1']->business_id,
        ]);

        ServiceCategory::factory()->count(2)->create([
            'business_id' => $ctx['business2']->business_id,
        ]);

        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business1']->business_id)
            ->getJson('/api/v1/service-categories');

        $response->assertStatus(200);
        $response->assertJsonCount(3, 'data');
    }
}
