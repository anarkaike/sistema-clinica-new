<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\Role;
use App\Models\Service;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class ServicesPatchCrossTenantForbiddenTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_patch_cross_tenant_is_forbidden()
    {
        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $b1 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $b2 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $s2 = Service::factory()->create(['business_id' => $b2->business_id, 'name' => 'Servico B2']);

        $user = User::factory()->create();
        $role = Role::factory()->create();
        DB::table('memberships')->insert([
            'user_id' => $user->id,
            'business_id' => $b1->business_id,
            'business_unit_id' => null,
            'role_id' => $role->role_id,
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        $token = $user->createToken('test')->plainTextToken;

        $res = $this->withHeader('Authorization', 'Bearer '.$token)
            ->withHeader('X-Business-Id', (string) $b1->business_id)
            ->patchJson('/api/v1/services/'.$s2->service_id, ['name' => 'Nao Deve Atualizar']);

        $res->assertStatus(404);
    }
}
