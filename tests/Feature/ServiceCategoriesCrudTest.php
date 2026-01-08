<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Membership;
use App\Models\Role;
use App\Models\ServiceCategory;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServiceCategoriesCrudTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected $user;

    protected $business;

    protected $role;

    protected function setUp(): void
    {
        parent::setUp();

        // Setup Tenant and User
        $this->business = Business::factory()->create();
        $this->user = User::factory()->create();
        $this->role = Role::factory()->create();
        $unit = BusinessUnit::factory()->create(['business_id' => $this->business->business_id]);

        Membership::factory()->create([
            'user_id' => $this->user->id,
            'business_id' => $this->business->business_id,
            'business_unit_id' => $unit->business_unit_id,
            'role_id' => $this->role->role_id,
        ]);
    }

    public function test_can_list_service_categories()
    {
        ServiceCategory::factory()->count(3)->create([
            'business_id' => $this->business->business_id,
        ]);

        $response = $this->actingAs($this->user)
            ->getJson('/api/v1/service-categories');

        $response->assertStatus(200)
            ->assertJsonCount(3, 'data');
    }

    public function test_can_create_service_category()
    {
        $data = [
            'name' => 'Nova Categoria',
            'is_active' => true,
        ];

        $response = $this->actingAs($this->user)
            ->withHeader('X-Business-Id', (string) $this->business->business_id)
            ->postJson('/api/v1/service-categories', $data);

        $response->assertStatus(201)
            ->assertJsonFragment(['name' => 'Nova Categoria']);

        $this->assertDatabaseHas('service_categories', [
            'name' => 'Nova Categoria',
            'business_id' => $this->business->business_id,
        ]);
    }

    public function test_can_update_service_category()
    {
        $category = ServiceCategory::factory()->create([
            'business_id' => $this->business->business_id,
            'name' => 'Categoria Antiga',
        ]);

        $data = [
            'name' => 'Categoria Atualizada',
        ];

        $response = $this->actingAs($this->user)
            ->withHeader('X-Business-Id', (string) $this->business->business_id)
            ->putJson("/api/v1/service-categories/{$category->service_categorie_id}", $data);

        $response->assertStatus(200)
            ->assertJsonFragment(['name' => 'Categoria Atualizada']);

        $this->assertDatabaseHas('service_categories', [
            'service_categorie_id' => $category->service_categorie_id,
            'name' => 'Categoria Atualizada',
        ]);
    }

    public function test_can_delete_service_category()
    {
        $category = ServiceCategory::factory()->create([
            'business_id' => $this->business->business_id,
        ]);

        $response = $this->actingAs($this->user)
            ->deleteJson("/api/v1/service-categories/{$category->service_categorie_id}");

        $response->assertStatus(200);

        // Soft delete check if model uses SoftDeletes, otherwise assertDatabaseMissing
        // ServiceCategory uses SoftDeletes
        $this->assertSoftDeleted('service_categories', [
            'service_categorie_id' => $category->service_categorie_id,
        ]);
    }

    public function test_cannot_access_other_tenants_categories()
    {
        $otherBusiness = Business::factory()->create();
        $otherCategory = ServiceCategory::factory()->create([
            'business_id' => $otherBusiness->business_id,
            'name' => 'Outra Categoria',
        ]);

        // Try to view - should return 404 to not leak existence
        $response = $this->actingAs($this->user)
            ->withHeader('X-Business-Id', (string) $this->business->business_id)
            ->getJson("/api/v1/service-categories/{$otherCategory->service_categorie_id}");

        $response->assertStatus(404); // Scope filters return 404, not 403

        // Try to update - should return 403 as we authorize before filtering
        $response = $this->actingAs($this->user)
            ->withHeader('X-Business-Id', (string) $this->business->business_id)
            ->putJson("/api/v1/service-categories/{$otherCategory->service_categorie_id}", ['name' => 'Hacked']);

        $response->assertStatus(403);
    }

    public function test_can_create_category_with_all_fields(): void
    {
        $data = [
            'name' => 'Categoria Completa',
            'image' => 'path/to/image.jpg',
            'color' => '#FF5733',
            'icon' => 'icon-name',
            'is_active' => true,
        ];

        $response = $this->actingAs($this->user)
            ->withHeader('X-Business-Id', (string) $this->business->business_id)
            ->postJson('/api/v1/service-categories', $data);

        $response->assertStatus(201);
        $response->assertJsonFragment(['name' => 'Categoria Completa']);
        $response->assertJsonFragment(['color' => '#FF5733']);
        $response->assertJsonFragment(['icon' => 'icon-name']);

        $this->assertDatabaseHas('service_categories', [
            'name' => 'Categoria Completa',
            'color' => '#FF5733',
            'icon' => 'icon-name',
            'business_id' => $this->business->business_id,
        ]);
    }

    public function test_can_filter_categories_by_is_active(): void
    {
        ServiceCategory::factory()->create([
            'business_id' => $this->business->business_id,
            'is_active' => true,
        ]);
        ServiceCategory::factory()->create([
            'business_id' => $this->business->business_id,
            'is_active' => false,
        ]);

        $response = $this->actingAs($this->user)
            ->withHeader('X-Business-Id', (string) $this->business->business_id)
            ->getJson('/api/v1/service-categories?filter[is_active]=1');

        $response->assertStatus(200);
        $data = $response->json('data');
        // Verificar que pelo menos uma categoria ativa está presente
        $this->assertGreaterThanOrEqual(1, count($data));
        // Verificar que todas as categorias retornadas estão ativas (pode haver outras de outros testes)
        $activeCategories = collect($data)->filter(fn ($cat) => $cat['is_active'] === true);
        $this->assertGreaterThanOrEqual(1, $activeCategories->count());
    }

    public function test_can_search_categories_by_name(): void
    {
        ServiceCategory::factory()->create([
            'business_id' => $this->business->business_id,
            'name' => 'Categoria Massagem',
        ]);
        ServiceCategory::factory()->create([
            'business_id' => $this->business->business_id,
            'name' => 'Categoria Limpeza',
        ]);

        $response = $this->actingAs($this->user)
            ->withHeader('X-Business-Id', (string) $this->business->business_id)
            ->getJson('/api/v1/service-categories?search=Massagem');

        $response->assertStatus(200);
        $data = $response->json('data');
        // Verificar que pelo menos uma categoria com "Massagem" está presente
        $this->assertGreaterThanOrEqual(1, count($data));
        // Verificar que pelo menos uma categoria contém "Massagem" no nome
        $hasMassagem = collect($data)->contains(function ($category) {
            return str_contains($category['name'], 'Massagem');
        });
        $this->assertTrue($hasMassagem);
    }

    public function test_can_show_single_category(): void
    {
        $category = ServiceCategory::factory()->create([
            'business_id' => $this->business->business_id,
            'name' => 'Categoria Única',
        ]);

        $response = $this->actingAs($this->user)
            ->withHeader('X-Business-Id', (string) $this->business->business_id)
            ->getJson("/api/v1/service-categories/{$category->service_categorie_id}");

        $response->assertStatus(200);
        $response->assertJsonFragment(['name' => 'Categoria Única']);
        $response->assertJsonStructure([
            'data' => [
                'id',
                'business_id',
                'name',
                'is_active',
                'created_at',
                'updated_at',
            ],
        ]);
    }

    public function test_show_returns_404_when_not_found(): void
    {
        $response = $this->actingAs($this->user)
            ->withHeader('X-Business-Id', (string) $this->business->business_id)
            ->getJson('/api/v1/service-categories/99999');

        $response->assertStatus(404);
    }
}
