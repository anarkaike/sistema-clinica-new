<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\Membership;
use App\Models\Role;
use App\Models\Service;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServicesAuthorizationTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_services_index_requires_auth_and_filters_by_business()
    {
        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $b1 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $b2 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $s1 = Service::factory()->create(['business_id' => $b1->business_id, 'name' => 'Consulta Geral']);
        $s2 = Service::factory()->create(['business_id' => $b2->business_id, 'name' => 'Exame Lab']);

        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $b1->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);
        $token = $user->createToken('test')->plainTextToken;

        $unauth = $this->getJson('/api/v1/services?filter[business_id]='.$b1->business_id);
        $unauth->assertStatus(401);

        $auth = $this->withHeader('Authorization', 'Bearer '.$token)->withHeader('X-Business-Id', (string) $b1->business_id)->getJson('/api/v1/services?filter[business_id]='.$b1->business_id);
        $auth->assertStatus(200);
        $ids = collect($auth->json('data'))->pluck('id')->all();
        $this->assertContains($s1->service_id, $ids);
        $this->assertNotContains($s2->service_id, $ids);

        if (config('database.default') !== 'sqlite') {
            $auth2 = $this->withHeader('Authorization', 'Bearer '.$token)->withHeader('X-Business-Id', (string) $b1->business_id)->getJson('/api/v1/services?filter[business_id]='.$b1->business_id.'&search=Consulta');
            $auth2->assertStatus(200);
            $ids2 = collect($auth2->json('data'))->pluck('id')->all();
            $this->assertContains($s1->service_id, $ids2);
            $this->assertNotContains($s2->service_id, $ids2);
        }
    }
}
