<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Membership;
use App\Models\Role;
use App\Models\ServiceCategory;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ServiceCategoriesCrudTest extends TestCase
{
    use RefreshDatabase;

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
}
