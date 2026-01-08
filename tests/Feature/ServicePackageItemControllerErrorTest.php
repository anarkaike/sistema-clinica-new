<?php

namespace Tests\Feature;

use Tests\TestCase;
use Tests\Concerns\RefreshesPostgresDatabase;
use App\Models\ServicePackageItem;
use App\Models\User;

class ServicePackageItemControllerErrorTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_show_returns_404_for_nonexistent_item()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $response = $this->get('/api/v1/service-package-items/999999');

        $response->assertStatus(404);
    }

    public function test_update_returns_422_for_invalid_data()
    {
        $item = ServicePackageItem::factory()->create();
        $business = $item->servicePackage->business;

        $user = User::factory()->create([
            'business_id' => $business->business_id
        ]);

        \App\Models\Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'status' => 'active'
        ]);

        $this->actingAs($user);

        $this->assertEquals($business->business_id, $item->servicePackage->business_id, "Item business mismatch");
        $this->assertEquals($business->business_id, $user->business_id, "User business mismatch");
        $this->assertTrue($user->memberships()->where('business_id', $business->business_id)->exists(), "Membership missing");

        $response = $this->put("/api/v1/service-package-items/{$item->service_package_item_id}", [
            'quantity' => 'invalid'
        ], [
            'X-Business-Id' => $business->business_id
        ]);

        $response->assertStatus(422);
    }

    public function test_delete_returns_404_for_nonexistent_item()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $response = $this->delete('/api/v1/service-package-items/999999');

        $response->assertStatus(404);
    }
}
