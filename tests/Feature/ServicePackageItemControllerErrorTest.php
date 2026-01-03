<?php

namespace Tests\Feature;

use Tests\TestCase;
use Illuminate\Foundation\Testing\RefreshDatabase;
use App\Models\ServicePackageItem;
use App\Models\User;

class ServicePackageItemControllerErrorTest extends TestCase
{
    use RefreshDatabase;

    public function test_show_returns_404_for_nonexistent_item()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $response = $this->get('/api/service-package-items/999');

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

        $response = $this->put("/api/service-package-items/{$item->service_package_item_id}", [
            'quantity' => 'invalid'
        ]);

        $response->assertStatus(422);
    }

    public function test_delete_returns_404_for_nonexistent_item()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $response = $this->delete('/api/service-package-items/999');

        $response->assertStatus(404);
    }
}
