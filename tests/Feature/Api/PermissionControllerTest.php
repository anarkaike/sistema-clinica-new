<?php

namespace Tests\Feature\Api;

use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Permission;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class PermissionControllerTest extends TestCase
{
    use RefreshesPostgresDatabase;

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

    public function test_index_returns_all_permissions(): void
    {
        $ctx = $this->bootTenant();
        $permission1 = Permission::factory()->create(['permission_name' => 'Criar Usuários', 'slug' => 'create-users']);
        $permission2 = Permission::factory()->create(['permission_name' => 'Editar Usuários', 'slug' => 'edit-users']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/permissions');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(2, count($data));
    }

    public function test_store_creates_permission(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'permission_name' => 'Deletar Usuários',
            'slug' => 'delete-users',
            'description' => 'Permite deletar usuários do sistema',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/permissions', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('permissions', [
            'permission_name' => 'Deletar Usuários',
            'slug' => 'delete-users',
        ]);
    }

    public function test_update_modifies_permission(): void
    {
        $ctx = $this->bootTenant();
        $permission = Permission::factory()->create(['permission_name' => 'Permissão Original', 'slug' => 'original']);

        $payload = [
            'permission_name' => 'Permissão Atualizada',
            'slug' => 'updated',
            'description' => 'Descrição atualizada',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/permissions/'.$permission->permission_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('permissions', [
            'permission_id' => $permission->permission_id,
            'permission_name' => 'Permissão Atualizada',
            'slug' => 'updated',
        ]);
    }

    public function test_delete_removes_permission(): void
    {
        $ctx = $this->bootTenant();
        $permission = Permission::factory()->create(['permission_name' => 'Permissão para Deletar', 'slug' => 'delete']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->deleteJson('/api/v1/permissions/'.$permission->permission_id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('permissions', [
            'permission_id' => $permission->permission_id,
        ]);
    }

    public function test_show_returns_permission(): void
    {
        $ctx = $this->bootTenant();
        $permission = Permission::factory()->create(['permission_name' => 'Permissão para Visualizar', 'slug' => 'view']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/permissions/'.$permission->permission_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.permission_id', $permission->permission_id);
        $res->assertJsonPath('data.permission_name', 'Permissão para Visualizar');
    }
}
