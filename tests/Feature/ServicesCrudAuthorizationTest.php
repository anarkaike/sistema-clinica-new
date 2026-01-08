<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\Membership;
use App\Models\Role;
use App\Models\Service;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServicesCrudAuthorizationTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function bootTenant(): array
    {
        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $b1 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $b2 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $b1->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);
        $token = $user->createToken('test')->plainTextToken;

        return compact('mv', 'plan', 'b1', 'b2', 'user', 'role', 'token');
    }

    public function test_create_requires_auth_and_succeeds_with_membership()
    {
        $ctx = $this->bootTenant();
        $payload = [
            'business_id' => $ctx['b1']->business_id,
            'name' => 'Novo Procedimento',
            'description' => 'Desc',
            'duration_minutes' => 60,
            'price' => 100.0,
            'price_promotional' => 90.0,
            'min_sessions' => 1,
            'max_sessions' => 1,
            'session_frequency_notes' => 'n/a',
            'pre_service_recommendations' => 'n/a',
            'post_service_recommendations' => 'n/a',
            'is_active' => true,
            'is_package_only' => false,
        ];

        $unauth = $this->postJson('/api/v1/services', $payload);
        $unauth->assertStatus(401);

        $auth = $this->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['b1']->business_id)
            ->postJson('/api/v1/services', $payload);
        $auth->assertStatus(201);
        $this->assertSame($ctx['b1']->business_id, (int) $auth->json('data.business_id'));
    }

    public function test_update_requires_membership_same_business()
    {
        $ctx = $this->bootTenant();
        $s1 = Service::factory()->create(['business_id' => $ctx['b1']->business_id, 'name' => 'A']);
        $s2 = Service::factory()->create(['business_id' => $ctx['b2']->business_id, 'name' => 'B']);

        $payload = [
            'business_id' => $ctx['b1']->business_id,
            'name' => 'A-Edit',
            'description' => 'Desc',
            'duration_minutes' => 45,
            'price' => 120.0,
            'price_promotional' => 100.0,
            'min_sessions' => 1,
            'max_sessions' => 1,
            'session_frequency_notes' => 'n/a',
            'pre_service_recommendations' => 'n/a',
            'post_service_recommendations' => 'n/a',
            'is_active' => true,
            'is_package_only' => false,
        ];

        $ok = $this->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['b1']->business_id)
            ->putJson('/api/v1/services/'.$s1->service_id, $payload);
        $ok->assertStatus(200);

        $payload2 = $payload;
        $payload2['business_id'] = $ctx['b2']->business_id;
        $forbidden = $this->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['b2']->business_id)
            ->putJson('/api/v1/services/'.$s2->service_id, $payload2);
        $forbidden->assertStatus(403);
    }

    public function test_delete_requires_membership()
    {
        $ctx = $this->bootTenant();
        $s1 = Service::factory()->create(['business_id' => $ctx['b1']->business_id, 'name' => 'A']);
        $s2 = Service::factory()->create(['business_id' => $ctx['b2']->business_id, 'name' => 'B']);

        $ok = $this->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['b1']->business_id)
            ->deleteJson('/api/v1/services/'.$s1->service_id);
        $ok->assertStatus(200);

        $forbidden = $this->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['b2']->business_id)
            ->deleteJson('/api/v1/services/'.$s2->service_id);
        $forbidden->assertStatus(403);
    }
}
