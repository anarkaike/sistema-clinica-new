<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class AuthSessionTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_session_endpoint_returns_context()
    {
        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $biz = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = \App\Models\BusinessUnit::factory()->create(['business_id' => $biz->business_id]);
        $role = Role::factory()->create(['slug' => 'admin']);

        $user = User::factory()->create(['password' => bcrypt('secret123')]);
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $biz->business_id,
            'business_unit_id' => $unit->business_unit_id,
            'role_id' => $role->role_id,
        ]);
        $token = $user->createToken('api')->plainTextToken;

        $res = $this->withHeader('Authorization', 'Bearer '.$token)
            ->withHeader('X-Business-Id', (string) $biz->business_id)
            ->getJson('/api/v1/auth/session');

        $res->assertStatus(200);
        $json = $res->json('data');
        $this->assertEquals($user->id, $json['user']['id']);
        $this->assertEquals($biz->business_id, $json['business']['business_id']);
        $this->assertEquals($unit->business_unit_id, $json['business_unit']['business_unit_id']);
        $this->assertEquals('admin', $json['membership']['role']);
    }
}

