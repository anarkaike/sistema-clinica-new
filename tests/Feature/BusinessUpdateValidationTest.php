<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;

class BusinessUpdateValidationTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_can_update_business_with_same_name()
    {
        $marketVertical = MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
            'name' => 'Original Name',
        ]);
        $user = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;

        $response = $this->withHeader('Authorization', 'Bearer '.$token)
            ->withHeader('X-Business-Id', (string) $business->business_id)
            ->putJson("/api/v1/businesses/{$business->business_id}", [
                'name' => 'Original Name',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ]);

        $response->assertStatus(200);
    }

    public function test_can_update_business_with_same_domain()
    {
        $marketVertical = MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
            'domain' => 'original-domain.com',
        ]);
        $user = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;

        $response = $this->withHeader('Authorization', 'Bearer '.$token)
            ->withHeader('X-Business-Id', (string) $business->business_id)
            ->putJson("/api/v1/businesses/{$business->business_id}", [
                'name' => 'New Name',
                'market_vertical_id' => $marketVertical->market_vertical_id,
                'domain' => 'original-domain.com',
            ]);

        $response->assertStatus(200);
    }
}
