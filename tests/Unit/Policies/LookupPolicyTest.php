<?php

namespace Tests\Unit\Policies;

use App\Models\Lookup;
use App\Models\User;
use App\Policies\LookupPolicy;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class LookupPolicyTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected LookupPolicy $policy;

    protected function setUp(): void
    {
        parent::setUp();
        $this->policy = new LookupPolicy;
    }

    public function test_view_any_allows_all_users(): void
    {
        $user = User::factory()->create();

        $result = $this->policy->viewAny($user);

        $this->assertTrue($result);
    }

    public function test_view_any_allows_different_users(): void
    {
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();

        $result1 = $this->policy->viewAny($user1);
        $result2 = $this->policy->viewAny($user2);

        $this->assertTrue($result1);
        $this->assertTrue($result2);
    }

    public function test_view_allows_all_users(): void
    {
        $user = User::factory()->create();
        $lookup = Lookup::factory()->create(['type' => 'test_type', 'value' => 'test_value']);

        $result = $this->policy->view($user, $lookup);

        $this->assertTrue($result);
    }

    public function test_view_allows_different_users_for_same_lookup(): void
    {
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();
        $lookup = Lookup::factory()->create(['type' => 'test_type', 'value' => 'test_value']);

        $result1 = $this->policy->view($user1, $lookup);
        $result2 = $this->policy->view($user2, $lookup);

        $this->assertTrue($result1);
        $this->assertTrue($result2);
    }

    public function test_view_allows_user_for_different_lookups(): void
    {
        $user = User::factory()->create();
        $lookup1 = Lookup::factory()->create(['type' => 'type1', 'value' => 'value1']);
        $lookup2 = Lookup::factory()->create(['type' => 'type2', 'value' => 'value2']);

        $result1 = $this->policy->view($user, $lookup1);
        $result2 = $this->policy->view($user, $lookup2);

        $this->assertTrue($result1);
        $this->assertTrue($result2);
    }

    public function test_create_allows_all_users(): void
    {
        $user = User::factory()->create();

        $result = $this->policy->create($user);

        $this->assertTrue($result);
    }

    public function test_create_allows_different_users(): void
    {
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();

        $result1 = $this->policy->create($user1);
        $result2 = $this->policy->create($user2);

        $this->assertTrue($result1);
        $this->assertTrue($result2);
    }

    public function test_update_allows_all_users(): void
    {
        $user = User::factory()->create();
        $lookup = Lookup::factory()->create(['type' => 'test_type', 'value' => 'test_value']);

        $result = $this->policy->update($user, $lookup);

        $this->assertTrue($result);
    }

    public function test_update_allows_different_users_for_same_lookup(): void
    {
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();
        $lookup = Lookup::factory()->create(['type' => 'test_type', 'value' => 'test_value']);

        $result1 = $this->policy->update($user1, $lookup);
        $result2 = $this->policy->update($user2, $lookup);

        $this->assertTrue($result1);
        $this->assertTrue($result2);
    }

    public function test_update_allows_user_for_different_lookups(): void
    {
        $user = User::factory()->create();
        $lookup1 = Lookup::factory()->create(['type' => 'type1', 'value' => 'value1']);
        $lookup2 = Lookup::factory()->create(['type' => 'type2', 'value' => 'value2']);

        $result1 = $this->policy->update($user, $lookup1);
        $result2 = $this->policy->update($user, $lookup2);

        $this->assertTrue($result1);
        $this->assertTrue($result2);
    }

    public function test_delete_allows_all_users(): void
    {
        $user = User::factory()->create();
        $lookup = Lookup::factory()->create(['type' => 'test_type', 'value' => 'test_value']);

        $result = $this->policy->delete($user, $lookup);

        $this->assertTrue($result);
    }

    public function test_delete_allows_different_users_for_same_lookup(): void
    {
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();
        $lookup = Lookup::factory()->create(['type' => 'test_type', 'value' => 'test_value']);

        $result1 = $this->policy->delete($user1, $lookup);
        $result2 = $this->policy->delete($user2, $lookup);

        $this->assertTrue($result1);
        $this->assertTrue($result2);
    }

    public function test_delete_allows_user_for_different_lookups(): void
    {
        $user = User::factory()->create();
        $lookup1 = Lookup::factory()->create(['type' => 'type1', 'value' => 'value1']);
        $lookup2 = Lookup::factory()->create(['type' => 'type2', 'value' => 'value2']);

        $result1 = $this->policy->delete($user, $lookup1);
        $result2 = $this->policy->delete($user, $lookup2);

        $this->assertTrue($result1);
        $this->assertTrue($result2);
    }

    // Testes de consistência - todas as permissões devem retornar true
    // (já que LookupPolicy é permissiva conforme documentação)

    public function test_all_permissions_are_permissive(): void
    {
        $user = User::factory()->create();
        $lookup = Lookup::factory()->create(['type' => 'test_type', 'value' => 'test_value']);

        $this->assertTrue($this->policy->viewAny($user));
        $this->assertTrue($this->policy->view($user, $lookup));
        $this->assertTrue($this->policy->create($user));
        $this->assertTrue($this->policy->update($user, $lookup));
        $this->assertTrue($this->policy->delete($user, $lookup));
    }
}

