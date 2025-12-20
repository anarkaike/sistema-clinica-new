<?php

namespace Tests\Feature\Api;

use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class MarketVerticalControllerTest extends TestCase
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

    public function test_index_returns_all_market_verticals(): void
    {
        $ctx = $this->bootTenant();
        $mv1 = MarketVertical::factory()->create(['name' => 'Saúde', 'key' => 'healthcare']);
        $mv2 = MarketVertical::factory()->create(['name' => 'Beleza', 'key' => 'beauty']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/market-verticals');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(2, count($data));
    }

    public function test_store_creates_market_vertical(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => 'Educação',
            'key' => 'education',
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/market-verticals', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('market_verticals', [
            'name' => 'Educação',
            'key' => 'education',
            'is_active' => true,
        ]);
    }

    public function test_update_modifies_market_vertical(): void
    {
        $ctx = $this->bootTenant();
        $mv = MarketVertical::factory()->create(['name' => 'Original', 'key' => 'original']);

        $payload = [
            'name' => 'Atualizado',
            'key' => 'updated',
            'is_active' => false,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/market-verticals/'.$mv->market_vertical_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('market_verticals', [
            'market_vertical_id' => $mv->market_vertical_id,
            'name' => 'Atualizado',
            'key' => 'updated',
        ]);
    }

    public function test_delete_removes_market_vertical(): void
    {
        $ctx = $this->bootTenant();
        $mv = MarketVertical::factory()->create(['name' => 'Para Deletar', 'key' => 'delete']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->deleteJson('/api/v1/market-verticals/'.$mv->market_vertical_id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('market_verticals', [
            'market_vertical_id' => $mv->market_vertical_id,
        ]);
    }

    public function test_show_returns_market_vertical(): void
    {
        $ctx = $this->bootTenant();
        $mv = MarketVertical::factory()->create(['name' => 'Para Visualizar', 'key' => 'view']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/market-verticals/'.$mv->market_vertical_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.market_vertical_id', $mv->market_vertical_id);
        $res->assertJsonPath('data.name', 'Para Visualizar');
    }
}
