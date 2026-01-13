<?php

namespace Tests\Feature\Api;

use App\Models\Product;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ProductControllerTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_user_can_list_products(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $business = \App\Models\Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $user = User::factory()->create(['business_id' => $business->business_id]);
        Product::factory()->count(2)->create(['business_id' => $business->business_id]);

        $response = $this->actingAs($user)->getJson(route('products.index'));

        $response->assertOk()
            ->assertJsonCount(2, 'data');
    }

    public function test_user_can_create_products(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $business = \App\Models\Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $user = User::factory()->create(['business_id' => $business->business_id]);

        $payload = [
            'business_id' => $business->business_id,
            'name' => 'example name',
            'sku' => 'example sku',
            'description' => 'example description',
            'price' => 9.99,
            'is_active' => true,

        ];

        $response = $this->actingAs($user)->postJson(route('products.store'), $payload);

        $response->assertCreated()
            ->assertJsonPath('data.business_id', $user->business_id);
    }
}
