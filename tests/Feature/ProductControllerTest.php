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
        $user = User::factory()->withBusiness()->create();
        Product::factory()->count(2)->create(['business_id' => $user->business_id]);

        $response = $this->actingAs($user)->getJson(route('products.index'));

        $response->assertOk()
            ->assertJsonCount(2, 'data');
    }

    public function test_user_can_create_products(): void
    {
        $user = User::factory()->withBusiness()->create();

        $payload = [
            'business_id' => $user->business_id,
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
