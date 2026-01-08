<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class BusinessImagesTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_business_update_merges_images_json()
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
            'images' => ['logo' => 'http://example.com/logo1.png'],
        ]);
        
        $user = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;

        // Update loginBackground
        $response = $this->withHeaders([
            'Authorization' => 'Bearer ' . $token,
            'X-Business-Id' => (string) $business->business_id,
        ])
            ->patchJson("/api/v1/businesses/{$business->business_id}", [
                'images' => ['loginBackground' => 'http://example.com/bg1.png']
            ]);

        $response->assertStatus(200);
        
        $business->refresh();
        
        $this->assertEquals('http://example.com/logo1.png', $business->images['logo']);
        $this->assertEquals('http://example.com/bg1.png', $business->images['loginBackground']);
        
        // Update logo again
        $response = $this->withHeaders([
            'Authorization' => 'Bearer ' . $token,
            'X-Business-Id' => (string) $business->business_id,
        ])
            ->patchJson("/api/v1/businesses/{$business->business_id}", [
                'images' => ['logo' => 'http://example.com/logo2.png']
            ]);
            
        $business->refresh();
        $this->assertEquals('http://example.com/logo2.png', $business->images['logo']);
        $this->assertEquals('http://example.com/bg1.png', $business->images['loginBackground']);
    }
}
