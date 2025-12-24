<?php

namespace Tests\Unit\Policies;

use App\Models\ApiKey;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use App\Policies\ApiKeyPolicy;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ApiKeyPolicyTest extends TestCase
{
    use RefreshDatabase;

    protected ApiKeyPolicy $policy;

    protected function setUp(): void
    {
        parent::setUp();
        $this->policy = new ApiKeyPolicy;
    }

    public function test_view_any_always_returns_true(): void
    {
        $user = User::factory()->create();

        $result = $this->policy->viewAny($user);

        $this->assertTrue($result);
    }

    public function test_view_allows_same_business(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => $businessUnit->business_unit_id]);

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
        ]);

        // Simular request com header X-Business-Id
        $request = request();
        $request->headers->set('X-Business-Id', (string) $business->business_id);

        $result = $this->policy->view($user, $apiKey);

        $this->assertTrue($result);
    }

    public function test_view_denies_different_business(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business1 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $business2 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit1 = BusinessUnit::factory()->create(['business_id' => $business1->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business1->business_id, 'role_id' => $role->role_id, 'business_unit_id' => $businessUnit1->business_unit_id]);

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business2->business_id,
        ]);

        // Simular request com header X-Business-Id do business1
        $request = request();
        $request->headers->set('X-Business-Id', (string) $business1->business_id);

        $result = $this->policy->view($user, $apiKey);

        $this->assertFalse($result);
    }

    public function test_create_allows_user_with_business(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => $businessUnit->business_unit_id]);

        // Simular request com header X-Business-Id
        $request = request();
        $request->headers->set('X-Business-Id', (string) $business->business_id);

        $result = $this->policy->create($user);

        $this->assertTrue($result);
    }

    public function test_create_denies_user_without_business(): void
    {
        $user = User::factory()->create();

        // Sem membership, sem business
        $result = $this->policy->create($user);

        $this->assertFalse($result);
    }

    public function test_update_allows_same_business(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => $businessUnit->business_unit_id]);

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
        ]);

        // Simular request com header X-Business-Id
        $request = request();
        $request->headers->set('X-Business-Id', (string) $business->business_id);

        $result = $this->policy->update($user, $apiKey);

        $this->assertTrue($result);
    }

    public function test_update_denies_different_business(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business1 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $business2 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit1 = BusinessUnit::factory()->create(['business_id' => $business1->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business1->business_id, 'role_id' => $role->role_id, 'business_unit_id' => $businessUnit1->business_unit_id]);

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business2->business_id,
        ]);

        // Simular request com header X-Business-Id do business1
        $request = request();
        $request->headers->set('X-Business-Id', (string) $business1->business_id);

        $result = $this->policy->update($user, $apiKey);

        $this->assertFalse($result);
    }

    public function test_delete_allows_same_business(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => $businessUnit->business_unit_id]);

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
        ]);

        // Simular request com header X-Business-Id
        $request = request();
        $request->headers->set('X-Business-Id', (string) $business->business_id);

        $result = $this->policy->delete($user, $apiKey);

        $this->assertTrue($result);
    }

    public function test_delete_denies_different_business(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business1 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $business2 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit1 = BusinessUnit::factory()->create(['business_id' => $business1->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business1->business_id, 'role_id' => $role->role_id, 'business_unit_id' => $businessUnit1->business_unit_id]);

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business2->business_id,
        ]);

        // Simular request com header X-Business-Id do business1
        $request = request();
        $request->headers->set('X-Business-Id', (string) $business1->business_id);

        $result = $this->policy->delete($user, $apiKey);

        $this->assertFalse($result);
    }

    public function test_view_allows_when_model_has_no_business_id(): void
    {
        $user = User::factory()->create();

        // Criar modelo sem business_id (simulado)
        $apiKey = new ApiKey();
        $apiKey->setAttribute('api_key_id', 1);
        $apiKey->setAttribute('business_id', null);

        $result = $this->policy->view($user, $apiKey);

        // Modelos sem business_id são permitidos (recursos globais)
        $this->assertTrue($result);
    }

    public function test_create_uses_fallback_business_id_when_header_missing(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => $businessUnit->business_unit_id]);

        // Sem header X-Business-Id, deve usar fallback (última membership)
        $result = $this->policy->create($user);

        $this->assertTrue($result);
    }

    public function test_view_works_with_multiple_memberships(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business1 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $business2 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit1 = BusinessUnit::factory()->create(['business_id' => $business1->business_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business1->business_id, 'role_id' => $role->role_id, 'business_unit_id' => $businessUnit1->business_unit_id]);
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business2->business_id, 'role_id' => $role->role_id, 'business_unit_id' => $businessUnit2->business_unit_id]);

        $apiKey1 = ApiKey::factory()->create([
            'business_id' => $business1->business_id,
        ]);
        $apiKey2 = ApiKey::factory()->create([
            'business_id' => $business2->business_id,
        ]);

        // Com header do business1, deve ver apiKey1
        $request = request();
        $request->headers->set('X-Business-Id', (string) $business1->business_id);
        $this->assertTrue($this->policy->view($user, $apiKey1));
        $this->assertFalse($this->policy->view($user, $apiKey2));

        // Com header do business2, deve ver apiKey2
        $request->headers->set('X-Business-Id', (string) $business2->business_id);
        $this->assertFalse($this->policy->view($user, $apiKey1));
        $this->assertTrue($this->policy->view($user, $apiKey2));
    }
}

