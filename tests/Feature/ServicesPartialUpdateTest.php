<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\Membership;
use App\Models\Role;
use App\Models\Service;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServicesPartialUpdateTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_patch_updates_only_name_in_same_business()
    {
        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $b1 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $service = Service::factory()->create(['business_id' => $b1->business_id, 'name' => 'Antigo Nome']);

        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $b1->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);
        $token = $user->createToken('test')->plainTextToken;

        $res = $this->withHeader('Authorization', 'Bearer '.$token)
            ->withHeader('X-Business-Id', (string) $b1->business_id)
            ->patchJson('/api/v1/services/'.$service->service_id, ['name' => 'Novo Nome']);

        $res->assertStatus(200);
        $this->assertSame('Novo Nome', (string) ($res->json('data.name') ?? $res->json('data.attributes.name')));
    }
}
