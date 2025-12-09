<?php

namespace Tests\Feature;

use Tests\TestCase;
use Illuminate\Foundation\Testing\RefreshDatabase;
use App\Models\User;
use App\Models\Role;
use App\Models\Business;
use App\Models\Membership;
use App\Models\Service;

class ServicesPatchMultiFieldTest extends TestCase
{
    use RefreshDatabase;

    public function test_patch_updates_multiple_fields_in_same_business()
    {
        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $b1 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $service = Service::factory()->create([
            'business_id' => $b1->business_id,
            'name' => 'Proc X',
            'description' => 'Desc antiga',
            'price' => 50,
            'is_active' => true,
            'is_package_only' => false,
        ]);

        $user = User::factory()->create();
        $role = Role::factory()->create();
        \Illuminate\Support\Facades\DB::table('memberships')->insert([
            'user_id' => $user->id,
            'business_id' => $b1->business_id,
            'business_unit_id' => null,
            'role_id' => $role->role_id,
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        $token = $user->createToken('test')->plainTextToken;

        $payload = [
            'name' => 'Proc X Editado',
            'description' => 'Nova desc',
            'price' => 75.5,
            'price_promotional' => 70.0,
        ];

        $res = $this->withHeader('Authorization', 'Bearer '.$token)
            ->withHeader('X-Business-Id', (string)$b1->business_id)
            ->patchJson('/api/v1/services/'.$service->service_id, $payload);

        $res->assertStatus(200);
        $data = $res->json('data') ?: $res->json('data.attributes');
        $this->assertSame('Proc X Editado', (string)$data['name']);
        $this->assertSame('Nova desc', (string)$data['description']);
    }
}
