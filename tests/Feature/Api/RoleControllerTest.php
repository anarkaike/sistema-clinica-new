<?php

namespace Tests\Feature\Api;

use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Tests\TestCase;

class RoleControllerTest extends TestCase
{
    use RefreshDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = \App\Models\Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);
        $token = $user->createToken('test')->plainTextToken;

        return compact('mv', 'plan', 'business', 'user', 'role', 'token');
    }

    public function test_index_returns_all_roles(): void
    {
        $ctx = $this->bootTenant();
        $role1 = Role::factory()->create(['role_name' => 'Admin', 'slug' => 'admin']);
        $role2 = Role::factory()->create(['role_name' => 'User', 'slug' => 'user']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/roles');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(2, count($data));
    }

    public function test_store_creates_role(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'role_name' => 'Novo Role',
            'slug' => 'novo-role',
            'description' => 'Descrição do novo role',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/roles', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('roles', [
            'role_name' => 'Novo Role',
            'slug' => 'novo-role',
        ]);
    }

    public function test_store_validates_required_fields(): void
    {
        $ctx = $this->bootTenant();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/roles', []);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['role_name', 'slug']);
    }

    public function test_store_enforces_unique_role_name_and_slug(): void
    {
        $ctx = $this->bootTenant();
        $existingRole = Role::factory()->create(['role_name' => 'Role Existente', 'slug' => 'role-existente']);

        $payload = [
            'role_name' => 'Role Existente',
            'slug' => 'role-existente',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/roles', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['role_name', 'slug']);
    }

    public function test_update_modifies_role(): void
    {
        $ctx = $this->bootTenant();
        $role = Role::factory()->create(['role_name' => 'Role Original', 'slug' => 'role-original']);

        $payload = [
            'role_name' => 'Role Atualizado',
            'slug' => 'role-atualizado',
            'description' => 'Nova descrição',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/roles/'.$role->role_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('roles', [
            'role_id' => $role->role_id,
            'role_name' => 'Role Atualizado',
            'slug' => 'role-atualizado',
        ]);
    }

    public function test_delete_removes_role(): void
    {
        $ctx = $this->bootTenant();
        $role = Role::factory()->create(['role_name' => 'Role para Deletar', 'slug' => 'role-deletar']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->deleteJson('/api/v1/roles/'.$role->role_id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('roles', [
            'role_id' => $role->role_id,
        ]);
    }

    public function test_show_returns_role(): void
    {
        $ctx = $this->bootTenant();
        $role = Role::factory()->create(['role_name' => 'Role para Visualizar', 'slug' => 'role-visualizar']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/roles/'.$role->role_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.role_id', $role->role_id);
        $res->assertJsonPath('data.role_name', 'Role para Visualizar');
    }

    public function test_sync_returns_changed_and_deleted_roles(): void
    {
        $ctx = $this->bootTenant();
        $role1 = Role::factory()->create(['role_name' => 'Role 1', 'slug' => 'role-1']);
        $role2 = Role::factory()->create(['role_name' => 'Role 2', 'slug' => 'role-2']);
        $role3 = Role::factory()->create(['role_name' => 'Role 3', 'slug' => 'role-3']);
        
        $role3->delete();
        $since = Carbon::now()->subHour();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/roles/sync?updated_since='.$since->toIso8601String());

        $res->assertStatus(200);
        $data = $res->json();
        $this->assertArrayHasKey('changed', $data);
        $this->assertArrayHasKey('deleted', $data);
        $this->assertArrayHasKey('serverTime', $data);
    }

    public function test_sync_filters_by_exclude_ids(): void
    {
        $ctx = $this->bootTenant();
        $role1 = Role::factory()->create(['role_name' => 'Role 1', 'slug' => 'role-1']);
        $role2 = Role::factory()->create(['role_name' => 'Role 2', 'slug' => 'role-2']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/roles/sync?exclude_ids[]='.$role1->role_id);

        $res->assertStatus(200);
        $data = $res->json('changed');
        $roleIds = collect($data)->pluck('role_id')->toArray();
        $this->assertNotContains($role1->role_id, $roleIds);
    }
}
