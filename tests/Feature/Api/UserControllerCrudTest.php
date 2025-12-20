<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserControllerCrudTest extends TestCase
{
    use RefreshDatabase;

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

    public function test_index_filters_by_business_id(): void
    {
        $ctx = $this->bootTenant();
        $user1 = User::factory()->create(['name' => 'User 1']);
        $user2 = User::factory()->create(['name' => 'User 2']);
        Membership::factory()->create(['user_id' => $user1->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        
        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        Membership::factory()->create(['user_id' => $user2->id, 'business_id' => $business2->business_id, 'role_id' => $ctx['role']->role_id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/users?filter[memberships.business_id]='.$ctx['business']->business_id);

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
    }

    public function test_index_supports_search(): void
    {
        $ctx = $this->bootTenant();
        $user1 = User::factory()->create(['name' => 'João Silva', 'email' => 'joao@example.com']);
        $user2 = User::factory()->create(['name' => 'Maria Santos', 'email' => 'maria@example.com']);
        Membership::factory()->create(['user_id' => $user1->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        Membership::factory()->create(['user_id' => $user2->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/users?search=João');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
    }

    public function test_store_creates_user(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novousuario@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/users', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('users', [
            'name' => 'Novo Usuário',
            'email' => 'novousuario@example.com',
        ]);
    }

    public function test_store_validates_required_fields(): void
    {
        $ctx = $this->bootTenant();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/users', []);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['name', 'email', 'password']);
    }

    public function test_update_modifies_user(): void
    {
        $ctx = $this->bootTenant();
        $user = User::factory()->create(['name' => 'User Original']);

        $payload = [
            'name' => 'User Atualizado',
            'email' => $user->email,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/users/'.$user->id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'name' => 'User Atualizado',
        ]);
    }

    public function test_delete_removes_user(): void
    {
        $ctx = $this->bootTenant();
        $user = User::factory()->create(['name' => 'User para Deletar']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/users/'.$user->id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('users', [
            'id' => $user->id,
        ]);
    }

    public function test_show_returns_user(): void
    {
        $ctx = $this->bootTenant();
        $user = User::factory()->create(['name' => 'User para Visualizar']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/users/'.$user->id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.id', $user->id);
        $res->assertJsonPath('data.name', 'User para Visualizar');
    }
}
