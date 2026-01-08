<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class BusinessPartialUpdateTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_patch_business_accepts_partial_fields()
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $biz = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
            'name' => 'Clinica A',
            'domain' => 'old.example.com',
            'slug' => 'clinica-a',
        ]);
        $user = User::factory()->create();
        $token = $user->createToken('api')->plainTextToken;

        $resp = $this->withHeader('Authorization', 'Bearer '.$token)
            ->withHeader('X-Business-Id', (string) $biz->business_id)
            ->patchJson('/api/v1/businesses/'.$biz->business_id, [
                'domain' => 'new.example.com',
            ]);

        $resp->assertStatus(200);
        $payload = $resp->json('data');
        $this->assertEquals('new.example.com', $payload['domain']);
        $this->assertEquals('Clinica A', $payload['name']);
        $this->assertEquals($mv->market_vertical_id, $payload['market_vertical_id']);
    }
}

