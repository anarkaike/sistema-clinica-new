<?php

namespace Tests\Unit\Policies;

use App\Models\ApiKey;
use App\Models\Business;
use App\Models\Membership;
use App\Models\User;
use App\Policies\ApiKeyPolicy;
use Tests\Concerns\RefreshesPostgresDatabase;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class ApiKeyPolicyTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected ApiKeyPolicy $policy;

    protected function setUp(): void
    {
        parent::setUp();
        $this->policy = new ApiKeyPolicy();
    }

    #[Test]
    public function a_user_can_view_any_api_key_within_their_business()
    {
        $user = User::factory()->create();
        $business = Business::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id]);

        $this->assertTrue($this->policy->viewAny($user));
    }

    #[Test]
    public function a_user_can_view_an_api_key_within_their_business()
    {
        $user = User::factory()->create();
        $business = Business::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id]);

        $apiKey = ApiKey::factory()->create(['business_id' => $business->business_id]);

        $this->assertTrue($this->policy->view($user, $apiKey));
    }

    #[Test]
    public function a_user_cannot_view_an_api_key_outside_their_business()
    {
        $user = User::factory()->create();
        $business1 = Business::factory()->create();
        $business2 = Business::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business1->business_id]);

        $apiKey = ApiKey::factory()->create(['business_id' => $business2->business_id]);

        $this->assertFalse($this->policy->view($user, $apiKey));
    }

    #[Test]
    public function a_user_can_create_api_keys_within_their_business()
    {
        $user = User::factory()->create();
        $business = Business::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id]);

        $this->assertTrue($this->policy->create($user));
    }

    #[Test]
    public function a_user_can_update_an_api_key_within_their_business()
    {
        $user = User::factory()->create();
        $business = Business::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id]);

        $apiKey = ApiKey::factory()->create(['business_id' => $business->business_id]);

        $this->assertTrue($this->policy->update($user, $apiKey));
    }

    #[Test]
    public function a_user_cannot_update_an_api_key_outside_their_business()
    {
        $user = User::factory()->create();
        $business1 = Business::factory()->create();
        $business2 = Business::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business1->business_id]);

        $apiKey = ApiKey::factory()->create(['business_id' => $business2->business_id]);

        $this->assertFalse($this->policy->update($user, $apiKey));
    }

    #[Test]
    public function a_user_can_delete_an_api_key_within_their_business()
    {
        $user = User::factory()->create();
        $business = Business::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id]);

        $apiKey = ApiKey::factory()->create(['business_id' => $business->business_id]);

        $this->assertTrue($this->policy->delete($user, $apiKey));
    }

    #[Test]
    public function a_user_cannot_delete_an_api_key_outside_their_business()
    {
        $user = User::factory()->create();
        $business1 = Business::factory()->create();
        $business2 = Business::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business1->business_id]);

        $apiKey = ApiKey::factory()->create(['business_id' => $business2->business_id]);

        $this->assertFalse($this->policy->delete($user, $apiKey));
    }

    #[Test]
    public function a_user_can_restore_an_api_key_within_their_business()
    {
        $user = User::factory()->create();
        $business = Business::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id]);

        $apiKey = ApiKey::factory()->create(['business_id' => $business->business_id]);

        $this->assertTrue($this->policy->restore($user, $apiKey));
    }

    #[Test]
    public function a_user_cannot_restore_an_api_key_outside_their_business()
    {
        $user = User::factory()->create();
        $business1 = Business::factory()->create();
        $business2 = Business::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business1->business_id]);

        $apiKey = ApiKey::factory()->create(['business_id' => $business2->business_id]);

        $this->assertFalse($this->policy->restore($user, $apiKey));
    }

    #[Test]
    public function a_user_can_force_delete_an_api_key_within_their_business()
    {
        $user = User::factory()->create();
        $business = Business::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id]);

        $apiKey = ApiKey::factory()->create(['business_id' => $business->business_id]);

        $this->assertTrue($this->policy->forceDelete($user, $apiKey));
    }

    #[Test]
    public function a_user_cannot_force_delete_an_api_key_outside_their_business()
    {
        $user = User::factory()->create();
        $business1 = Business::factory()->create();
        $business2 = Business::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business1->business_id]);

        $apiKey = ApiKey::factory()->create(['business_id' => $business2->business_id]);

        $this->assertFalse($this->policy->forceDelete($user, $apiKey));
    }
}
