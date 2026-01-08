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

class ServiceCategoryConcurrencyTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create([
            'key' => 'test-'.time().'-'.uniqid(),
        ]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'role_id' => $role->role_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        return compact('mv', 'plan', 'business', 'businessUnit', 'user', 'role');
    }

    public function test_multiple_categories_can_be_created_simultaneously(): void
    {
        $ctx = $this->bootTenant();

        $responses = [];
        $categories = [];

        // Simular 5 criações simultâneas
        for ($i = 0; $i < 5; $i++) {
            $categories[] = [
                'name' => "Categoria {$i}",
                'is_active' => true,
            ];
        }

        // Executar criações sequencialmente (simulando concorrência)
        foreach ($categories as $categoryData) {
            $response = $this->actingAs($ctx['user'])
                ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
                ->postJson('/api/v1/service-categories', $categoryData);
            $responses[] = $response;
        }

        // Todos devem ter sucesso
        foreach ($responses as $response) {
            $response->assertStatus(201);
        }

        // Verificar que todas as categorias foram criadas apenas para este business
        $this->assertEquals(5, ServiceCategory::where('business_id', $ctx['business']->business_id)->count());
        foreach ($categories as $categoryData) {
            $this->assertDatabaseHas('service_categories', [
                'name' => $categoryData['name'],
                'business_id' => $ctx['business']->business_id,
            ]);
        }
    }

    public function test_concurrent_updates_to_same_category_maintain_consistency(): void
    {
        $ctx = $this->bootTenant();
        $category = ServiceCategory::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'name' => 'Categoria Original',
        ]);

        // Simular múltiplas atualizações simultâneas
        $updates = [
            ['name' => 'Categoria Atualizada 1'],
            ['name' => 'Categoria Atualizada 2'],
            ['name' => 'Categoria Atualizada 3'],
        ];

        $responses = [];
        foreach ($updates as $updateData) {
            $response = $this->actingAs($ctx['user'])
                ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
                ->putJson('/api/v1/service-categories/'.$category->service_categorie_id, $updateData);
            $responses[] = $response;
        }

        // Todas devem ter sucesso (última atualização vence)
        foreach ($responses as $response) {
            $response->assertStatus(200);
        }

        // Verificar que categoria foi atualizada (última atualização)
        $category->refresh();
        $this->assertContains($category->name, ['Categoria Atualizada 1', 'Categoria Atualizada 2', 'Categoria Atualizada 3']);
    }

    public function test_concurrent_create_and_update_operations(): void
    {
        $ctx = $this->bootTenant();
        $category = ServiceCategory::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'name' => 'Categoria Original',
        ]);

        // Simular criação e atualização simultâneas
        $createResponse = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-categories', [
                'name' => 'Nova Categoria',
                'is_active' => true,
            ]);

        $updateResponse = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/service-categories/'.$category->service_categorie_id, [
                'name' => 'Categoria Atualizada',
            ]);

        // Ambas devem ter sucesso
        $createResponse->assertStatus(201);
        $updateResponse->assertStatus(200);

        // Verificar que ambas operações foram bem-sucedidas
        $this->assertDatabaseHas('service_categories', [
            'name' => 'Nova Categoria',
            'business_id' => $ctx['business']->business_id,
        ]);

        $category->refresh();
        $this->assertEquals('Categoria Atualizada', $category->name);
    }

    public function test_concurrent_delete_operations(): void
    {
        $ctx = $this->bootTenant();
        $category1 = ServiceCategory::factory()->create([
            'business_id' => $ctx['business']->business_id,
        ]);
        $category2 = ServiceCategory::factory()->create([
            'business_id' => $ctx['business']->business_id,
        ]);

        // Simular múltiplas exclusões simultâneas
        $delete1 = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/service-categories/'.$category1->service_categorie_id);

        $delete2 = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/service-categories/'.$category2->service_categorie_id);

        // Ambas devem ter sucesso
        $delete1->assertStatus(200);
        $delete2->assertStatus(200);

        // Verificar que ambas foram soft-deleted
        $this->assertSoftDeleted('service_categories', [
            'service_categorie_id' => $category1->service_categorie_id,
        ]);
        $this->assertSoftDeleted('service_categories', [
            'service_categorie_id' => $category2->service_categorie_id,
        ]);
    }

    public function test_concurrent_update_and_delete_operations(): void
    {
        $ctx = $this->bootTenant();
        $category = ServiceCategory::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'name' => 'Categoria Original',
        ]);

        // Simular atualização e exclusão simultâneas
        $updateResponse = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/service-categories/'.$category->service_categorie_id, [
                'name' => 'Categoria Atualizada',
            ]);

        $deleteResponse = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/service-categories/'.$category->service_categorie_id);

        // Ambas podem ter sucesso (dependendo da ordem)
        // Se delete executar primeiro, update pode retornar 404
        // Se update executar primeiro, delete pode retornar 200
        $this->assertTrue(
            ($updateResponse->status() === 200 && $deleteResponse->status() === 200) ||
            ($updateResponse->status() === 404 && $deleteResponse->status() === 200) ||
            ($updateResponse->status() === 200 && $deleteResponse->status() === 404)
        );

        // Verificar que categoria foi deletada (soft delete)
        $this->assertSoftDeleted('service_categories', [
            'service_categorie_id' => $category->service_categorie_id,
        ]);
    }

    public function test_concurrent_list_operations_maintain_consistency(): void
    {
        $ctx = $this->bootTenant();

        // Criar algumas categorias
        ServiceCategory::factory()->count(3)->create([
            'business_id' => $ctx['business']->business_id,
        ]);

        // Simular múltiplas listagens simultâneas
        $responses = [];
        for ($i = 0; $i < 5; $i++) {
            $response = $this->actingAs($ctx['user'])
                ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
                ->getJson('/api/v1/service-categories');
            $responses[] = $response;
        }

        // Todas devem retornar sucesso e mesmo número de itens
        foreach ($responses as $response) {
            $response->assertStatus(200);
            $data = $response->json('data');
            $this->assertCount(3, $data);
        }
    }

    public function test_concurrent_sync_operations(): void
    {
        $ctx = $this->bootTenant();

        // Criar categorias
        ServiceCategory::factory()->count(2)->create([
            'business_id' => $ctx['business']->business_id,
        ]);

        // Simular múltiplas sincronizações simultâneas
        $responses = [];
        for ($i = 0; $i < 3; $i++) {
            $response = $this->actingAs($ctx['user'])
                ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
                ->getJson('/api/v1/service-categories/sync?business_id='.$ctx['business']->business_id);
            $responses[] = $response;
        }

        // Todas devem retornar sucesso
        foreach ($responses as $response) {
            $response->assertStatus(200);
            $payload = $response->json();
            $this->assertArrayHasKey('changed', $payload);
            $this->assertArrayHasKey('deleted', $payload);
        }
    }

    public function test_concurrent_operations_with_different_users(): void
    {
        $ctx = $this->bootTenant();

        // Criar segundo usuário no mesmo business
        $user2 = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user2->id,
            'business_id' => $ctx['business']->business_id,
            'role_id' => $ctx['role']->role_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $category = ServiceCategory::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'name' => 'Categoria Original',
        ]);

        // Usuário 1 atualiza
        $update1 = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/service-categories/'.$category->service_categorie_id, [
                'name' => 'Atualizado por User 1',
            ]);

        // Usuário 2 atualiza
        $update2 = $this->actingAs($user2)
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/service-categories/'.$category->service_categorie_id, [
                'name' => 'Atualizado por User 2',
            ]);

        // Ambas devem ter sucesso
        $update1->assertStatus(200);
        $update2->assertStatus(200);

        // Verificar que categoria foi atualizada (última atualização vence)
        $category->refresh();
        $this->assertContains($category->name, ['Atualizado por User 1', 'Atualizado por User 2']);
    }
}




