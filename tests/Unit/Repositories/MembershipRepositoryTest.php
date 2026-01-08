<?php

namespace Tests\Unit\Repositories;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use App\Repositories\MembershipRepository;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class MembershipRepositoryTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected MembershipRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new MembershipRepository;
    }

    protected function createMembership(array $attributes = []): Membership
    {
        $mv = MarketVertical::factory()->create(['key' => 'test_'.uniqid().'_'.time()]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $user = User::factory()->create();
        $role = Role::factory()->create();

        return Membership::factory()->create(array_merge([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'role_id' => $role->role_id,
        ], $attributes));
    }

    public function test_all_returns_paginated_results(): void
    {
        $this->createMembership();
        $this->createMembership();

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertGreaterThanOrEqual(2, $result->total());
    }

    public function test_find_returns_membership_when_exists(): void
    {
        $membership = $this->createMembership();

        $result = $this->repository->find($membership->membership_id);

        $this->assertInstanceOf(Membership::class, $result);
        $this->assertEquals($membership->membership_id, $result->membership_id);
    }

    public function test_find_returns_null_when_not_exists(): void
    {
        $result = $this->repository->find(99999);

        $this->assertNull($result);
    }

    public function test_create_creates_new_membership(): void
    {
        $mv = MarketVertical::factory()->create(['key' => 'test_'.uniqid().'_'.time()]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $user = User::factory()->create();
        $role = Role::factory()->create();

        $data = [
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'role_id' => $role->role_id,
            'status' => 'active',
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(Membership::class, $result);
        $this->assertEquals($user->id, $result->user_id);
        $this->assertEquals($business->business_id, $result->business_id);
        $this->assertEquals('active', $result->status);
        $this->assertDatabaseHas('memberships', [
            'membership_id' => $result->membership_id,
            'user_id' => $user->id,
        ]);
    }

    public function test_update_modifies_existing_membership(): void
    {
        $membership = $this->createMembership(['status' => 'active']);

        $result = $this->repository->update($membership->membership_id, [
            'status' => 'inactive',
        ]);

        $this->assertTrue($result);
        $membership->refresh();
        $this->assertEquals('inactive', $membership->status);
    }

    public function test_update_returns_false_when_not_found(): void
    {
        $result = $this->repository->update(99999, ['status' => 'active']);

        $this->assertFalse($result);
    }

    public function test_delete_soft_deletes_membership(): void
    {
        $membership = $this->createMembership();

        $result = $this->repository->delete($membership->membership_id);

        $this->assertTrue($result);
        $this->assertSoftDeleted('memberships', [
            'membership_id' => $membership->membership_id,
        ]);
    }

    public function test_delete_returns_false_when_not_found(): void
    {
        $result = $this->repository->delete(99999);

        $this->assertFalse($result);
    }

    public function test_find_by_user_id_returns_latest_membership(): void
    {
        $mv = MarketVertical::factory()->create(['key' => 'test_'.uniqid().'_'.time()]);
        $plan = Plan::factory()->create();
        $business1 = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $business2 = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit1 = BusinessUnit::factory()->create(['business_id' => $business1->business_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();

        // Criar duas memberships para o mesmo usuário
        $oldMembership = Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business1->business_id,
            'business_unit_id' => $businessUnit1->business_unit_id,
            'role_id' => $role->role_id,
            'created_at' => now()->subDay(),
        ]);

        $newMembership = Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
            'role_id' => $role->role_id,
            'created_at' => now(),
        ]);

        $result = $this->repository->findByUserId($user->id);

        $this->assertInstanceOf(Membership::class, $result);
        $this->assertEquals($newMembership->membership_id, $result->membership_id);
        $this->assertNotEquals($oldMembership->membership_id, $result->membership_id);
    }

    public function test_find_by_user_id_returns_null_when_user_has_no_memberships(): void
    {
        $user = User::factory()->create();

        $result = $this->repository->findByUserId($user->id);

        $this->assertNull($result);
    }

    public function test_find_by_user_id_orders_by_created_at_desc(): void
    {
        $mv = MarketVertical::factory()->create(['key' => 'test_'.uniqid().'_'.time()]);
        $plan = Plan::factory()->create();
        $business1 = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $business2 = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $business3 = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit1 = BusinessUnit::factory()->create(['business_id' => $business1->business_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $businessUnit3 = BusinessUnit::factory()->create(['business_id' => $business3->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();

        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business1->business_id,
            'business_unit_id' => $businessUnit1->business_unit_id,
            'role_id' => $role->role_id,
            'created_at' => now()->subDays(2),
        ]);

        $middleMembership = Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
            'role_id' => $role->role_id,
            'created_at' => now()->subDay(),
        ]);

        $latestMembership = Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business3->business_id,
            'business_unit_id' => $businessUnit3->business_unit_id,
            'role_id' => $role->role_id,
            'created_at' => now(),
        ]);

        $result = $this->repository->findByUserId($user->id);

        $this->assertInstanceOf(Membership::class, $result);
        $this->assertEquals($latestMembership->membership_id, $result->membership_id);
    }

    public function test_query_returns_builder(): void
    {
        $result = $this->repository->query();

        $this->assertInstanceOf(\Illuminate\Database\Eloquent\Builder::class, $result);
    }

    public function test_query_can_be_chained(): void
    {
        $membership = $this->createMembership(['status' => 'active']);

        $result = $this->repository->query()
            ->where('status', 'active')
            ->first();

        $this->assertInstanceOf(Membership::class, $result);
        $this->assertEquals($membership->membership_id, $result->membership_id);
    }

    public function test_query_can_filter_by_business_id(): void
    {
        $membership1 = $this->createMembership();
        $membership2 = $this->createMembership();

        $result = $this->repository->query()
            ->where('business_id', $membership1->business_id)
            ->get();

        $this->assertGreaterThanOrEqual(1, $result->count());
        foreach ($result as $item) {
            $this->assertEquals($membership1->business_id, $item->business_id);
        }
    }

    public function test_query_can_filter_by_user_id(): void
    {
        $membership1 = $this->createMembership();
        $membership2 = $this->createMembership();

        $result = $this->repository->query()
            ->where('user_id', $membership1->user_id)
            ->get();

        $this->assertGreaterThanOrEqual(1, $result->count());
        foreach ($result as $item) {
            $this->assertEquals($membership1->user_id, $item->user_id);
        }
    }

    public function test_query_can_filter_by_role_id(): void
    {
        $membership1 = $this->createMembership();
        $membership2 = $this->createMembership();

        $result = $this->repository->query()
            ->where('role_id', $membership1->role_id)
            ->get();

        $this->assertGreaterThanOrEqual(1, $result->count());
        foreach ($result as $item) {
            $this->assertEquals($membership1->role_id, $item->role_id);
        }
    }

    public function test_query_can_filter_by_status(): void
    {
        $this->createMembership(['status' => 'active']);
        $this->createMembership(['status' => 'inactive']);
        $this->createMembership(['status' => 'active']);

        $result = $this->repository->query()
            ->where('status', 'active')
            ->get();

        $this->assertGreaterThanOrEqual(2, $result->count());
        foreach ($result as $item) {
            $this->assertEquals('active', $item->status);
        }
    }

    public function test_all_returns_empty_when_no_memberships(): void
    {
        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertEquals(0, $result->total());
    }

    public function test_find_handles_string_id(): void
    {
        $membership = $this->createMembership();

        $result = $this->repository->find((string) $membership->membership_id);

        $this->assertInstanceOf(Membership::class, $result);
        $this->assertEquals($membership->membership_id, $result->membership_id);
    }

    public function test_update_handles_partial_data(): void
    {
        $membership = $this->createMembership([
            'status' => 'active',
        ]);

        $result = $this->repository->update($membership->membership_id, [
            'status' => 'inactive',
        ]);

        $this->assertTrue($result);
        $membership->refresh();
        $this->assertEquals('inactive', $membership->status);
    }

    public function test_all_respects_pagination(): void
    {
        $this->createMembership();
        $this->createMembership();
        $this->createMembership();

        $result = $this->repository->all();

        $this->assertLessThanOrEqual(15, $result->count()); // Default per page
    }

    public function test_find_by_user_id_excludes_soft_deleted(): void
    {
        $mv = MarketVertical::factory()->create(['key' => 'test_'.uniqid().'_'.time()]);
        $plan = Plan::factory()->create();
        $business1 = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $business2 = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit1 = BusinessUnit::factory()->create([
            'business_id' => $business1->business_id,
        ]);
        $businessUnit2 = BusinessUnit::factory()->create([
            'business_id' => $business2->business_id,
        ]);
        $user = User::factory()->create();
        $role = Role::factory()->create();

        $deletedMembership = Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business1->business_id,
            'business_unit_id' => $businessUnit1->business_unit_id,
            'role_id' => $role->role_id,
            'deleted_at' => now(),
        ]);

        $activeMembership = Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
            'role_id' => $role->role_id,
            'deleted_at' => null,
        ]);

        $result = $this->repository->findByUserId($user->id);

        $this->assertInstanceOf(Membership::class, $result);
        $this->assertEquals($activeMembership->membership_id, $result->membership_id);
        $this->assertNotEquals($deletedMembership->membership_id, $result->membership_id);
    }
}
