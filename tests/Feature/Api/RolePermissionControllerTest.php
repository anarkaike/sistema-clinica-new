<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Permission;
use App\Models\Plan;
use App\Models\Role;
use App\Models\RolePermission;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class RolePermissionControllerTest extends TestCase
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

    public function test_index_returns_role_permissions(): void
    {
        $ctx = $this->bootTenant();
        $permission1 = Permission::factory()->create();
        $permission2 = Permission::factory()->create();

        RolePermission::factory()->create([
            'role_id' => $ctx['role']->role_id,
            'permission_id' => $permission1->permission_id,
        ]);
        RolePermission::factory()->create([
            'role_id' => $ctx['role']->role_id,
            'permission_id' => $permission2->permission_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/role-permissions');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(2, count($data));
    }

    public function test_store_creates_role_permission(): void
    {
        $ctx = $this->bootTenant();
        $permission = Permission::factory()->create();

        $payload = [
            'role_id' => $ctx['role']->role_id,
            'permission_id' => $permission->permission_id,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/role-permissions', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('role_permissions', [
            'role_id' => $ctx['role']->role_id,
            'permission_id' => $permission->permission_id,
        ]);
    }

    public function test_update_modifies_role_permission(): void
    {
        $ctx = $this->bootTenant();
        $permission1 = Permission::factory()->create();
        $permission2 = Permission::factory()->create();
        $rolePermission = RolePermission::factory()->create([
            'role_id' => $ctx['role']->role_id,
            'permission_id' => $permission1->permission_id,
        ]);

        $payload = [
            'role_id' => $ctx['role']->role_id,
            'permission_id' => $permission2->permission_id,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/role-permissions/'.$rolePermission->role_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('role_permissions', [
            'role_id' => $ctx['role']->role_id,
            'permission_id' => $permission2->permission_id,
        ]);
    }

    public function test_delete_removes_role_permission(): void
    {
        $ctx = $this->bootTenant();
        $permission = Permission::factory()->create();
        $rolePermission = RolePermission::factory()->create([
            'role_id' => $ctx['role']->role_id,
            'permission_id' => $permission->permission_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/role-permissions/'.$rolePermission->role_id);

        $res->assertStatus(200);
        $this->assertDatabaseMissing('role_permissions', [
            'role_id' => $ctx['role']->role_id,
            'permission_id' => $permission->permission_id,
        ]);
    }

    public function test_show_returns_role_permission(): void
    {
        $ctx = $this->bootTenant();
        $permission = Permission::factory()->create();
        $rolePermission = RolePermission::factory()->create([
            'role_id' => $ctx['role']->role_id,
            'permission_id' => $permission->permission_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/role-permissions/'.$rolePermission->role_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.role_id', $ctx['role']->role_id);
        $res->assertJsonPath('data.permission_id', $permission->permission_id);
    }
}
