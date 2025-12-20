<?php

namespace Tests\Feature\Api;

use App\Models\Lookup;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class LookupControllerTest extends TestCase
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

    public function test_index_returns_all_lookups(): void
    {
        $ctx = $this->bootTenant();
        $lookup1 = Lookup::factory()->create(['type' => 'status', 'value' => 'active', 'label' => 'Ativo']);
        $lookup2 = Lookup::factory()->create(['type' => 'status', 'value' => 'inactive', 'label' => 'Inativo']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(2, count($data));
    }

    public function test_store_creates_lookup(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'priority',
            'value' => 'high',
            'label' => 'Alta',
            'display_order' => 1,
            'is_active' => true,
            'color_hex' => '#FF0000',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('lookups', [
            'type' => 'priority',
            'value' => 'high',
            'label' => 'Alta',
        ]);
    }

    public function test_update_modifies_lookup(): void
    {
        $ctx = $this->bootTenant();
        $lookup = Lookup::factory()->create(['type' => 'status', 'value' => 'pending', 'label' => 'Pendente']);

        $payload = [
            'type' => 'status',
            'value' => 'pending',
            'label' => 'Pendente Atualizado',
            'display_order' => 2,
            'is_active' => false,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/lookups/'.$lookup->lookup_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('lookups', [
            'lookup_id' => $lookup->lookup_id,
            'label' => 'Pendente Atualizado',
            'is_active' => false,
        ]);
    }

    public function test_delete_removes_lookup(): void
    {
        $ctx = $this->bootTenant();
        $lookup = Lookup::factory()->create(['type' => 'status', 'value' => 'deleted', 'label' => 'Deletado']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->deleteJson('/api/v1/lookups/'.$lookup->lookup_id);

        $res->assertStatus(200);
        $this->assertDatabaseMissing('lookups', [
            'lookup_id' => $lookup->lookup_id,
        ]);
    }

    public function test_show_returns_lookup(): void
    {
        $ctx = $this->bootTenant();
        $lookup = Lookup::factory()->create(['type' => 'status', 'value' => 'view', 'label' => 'Visualizar']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups/'.$lookup->lookup_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.lookup_id', $lookup->lookup_id);
        $res->assertJsonPath('data.label', 'Visualizar');
    }
}
