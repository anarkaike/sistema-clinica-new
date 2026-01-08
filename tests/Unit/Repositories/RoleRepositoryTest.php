<?php

namespace Tests\Unit\Repositories;

use App\Models\Role;
use App\Repositories\RoleRepository;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class RoleRepositoryTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected RoleRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new RoleRepository;
    }

    public function test_all_returns_paginated_results(): void
    {
        Role::factory()->create(['role_name' => 'Role 1 '.uniqid(), 'slug' => 'role-1-'.uniqid()]);
        Role::factory()->create(['role_name' => 'Role 2 '.uniqid(), 'slug' => 'role-2-'.uniqid()]);

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertGreaterThanOrEqual(2, $result->total());
    }

    public function test_find_returns_role_when_exists(): void
    {
        $role = Role::factory()->create(['role_name' => 'Test Role '.uniqid(), 'slug' => 'test-role-'.uniqid()]);

        $result = $this->repository->find($role->role_id);

        $this->assertInstanceOf(Role::class, $result);
        $this->assertEquals($role->role_id, $result->role_id);
    }

    public function test_find_returns_null_when_not_exists(): void
    {
        $result = $this->repository->find(99999);

        $this->assertNull($result);
    }

    public function test_create_creates_new_role(): void
    {
        $data = [
            'role_name' => 'Test Role',
            'slug' => 'test-role',
            'description' => 'Test Description',
            'is_admin_saas' => false,
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(Role::class, $result);
        $this->assertEquals('Test Role', $result->role_name);
        $this->assertEquals('test-role', $result->slug);
        $this->assertDatabaseHas('roles', [
            'role_id' => $result->role_id,
            'slug' => 'test-role',
        ]);
    }

    public function test_update_modifies_existing_role(): void
    {
        $role = Role::factory()->create(['role_name' => 'Old Name']);

        $result = $this->repository->update($role->role_id, [
            'role_name' => 'New Name',
        ]);

        $this->assertTrue($result);
        $role->refresh();
        $this->assertEquals('New Name', $role->role_name);
    }

    public function test_update_returns_false_when_not_found(): void
    {
        $result = $this->repository->update(99999, ['role_name' => 'Test']);

        $this->assertFalse($result);
    }

    public function test_delete_soft_deletes_role(): void
    {
        $role = Role::factory()->create(['role_name' => 'Delete Role '.uniqid(), 'slug' => 'delete-role-'.uniqid()]);

        $result = $this->repository->delete($role->role_id);

        $this->assertTrue($result);
        $this->assertSoftDeleted('roles', [
            'role_id' => $role->role_id,
        ]);
    }

    public function test_delete_returns_false_when_not_found(): void
    {
        $result = $this->repository->delete(99999);

        $this->assertFalse($result);
    }

    public function test_query_returns_builder(): void
    {
        $result = $this->repository->query();

        $this->assertInstanceOf(\Illuminate\Database\Eloquent\Builder::class, $result);
    }

    public function test_query_can_be_chained(): void
    {
        $slug = 'admin-'.uniqid();
        $role = Role::factory()->create(['role_name' => 'Admin Role '.uniqid(), 'slug' => $slug]);

        $result = $this->repository->query()
            ->where('slug', $slug)
            ->first();

        $this->assertInstanceOf(Role::class, $result);
        $this->assertEquals($role->role_id, $result->role_id);
    }

    public function test_query_can_filter_by_slug(): void
    {
        $slug1 = 'admin-'.uniqid();
        $slug2 = 'user-'.uniqid();
        Role::factory()->create(['role_name' => 'Admin Role '.uniqid(), 'slug' => $slug1]);
        Role::factory()->create(['role_name' => 'User Role '.uniqid(), 'slug' => $slug2]);

        $result = $this->repository->query()
            ->where('slug', $slug1)
            ->get();

        $this->assertGreaterThanOrEqual(1, $result->count());
        foreach ($result as $item) {
            $this->assertEquals($slug1, $item->slug);
        }
    }

    public function test_query_can_filter_by_is_admin_saas(): void
    {
        Role::factory()->create(['role_name' => 'Admin Role '.uniqid(), 'slug' => 'admin-role-'.uniqid(), 'is_admin_saas' => true]);
        Role::factory()->create(['role_name' => 'User Role 1 '.uniqid(), 'slug' => 'user-role-1-'.uniqid(), 'is_admin_saas' => false]);
        Role::factory()->create(['role_name' => 'User Role 2 '.uniqid(), 'slug' => 'user-role-2-'.uniqid(), 'is_admin_saas' => false]);

        $result = $this->repository->query()
            ->where('is_admin_saas', true)
            ->get();

        $this->assertGreaterThanOrEqual(1, $result->count());
        foreach ($result as $item) {
            $this->assertTrue($item->is_admin_saas);
        }
    }

    public function test_all_returns_empty_when_no_roles(): void
    {
        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertEquals(0, $result->total());
    }

    public function test_find_handles_string_id(): void
    {
        $role = Role::factory()->create(['role_name' => 'String ID Role '.uniqid(), 'slug' => 'string-id-role-'.uniqid()]);

        $result = $this->repository->find((string) $role->role_id);

        $this->assertInstanceOf(Role::class, $result);
        $this->assertEquals($role->role_id, $result->role_id);
    }

    public function test_update_handles_partial_data(): void
    {
        $uniqueId = uniqid();
        $role = Role::factory()->create([
            'role_name' => 'Original Name '.$uniqueId,
            'slug' => 'original-name-'.$uniqueId,
            'description' => 'Original Description',
        ]);

        $result = $this->repository->update($role->role_id, [
            'role_name' => 'Updated Name '.$uniqueId,
        ]);

        $this->assertTrue($result);
        $role->refresh();
        $this->assertEquals('Updated Name '.$uniqueId, $role->role_name);
        $this->assertEquals('Original Description', $role->description); // Preservado
    }

    public function test_all_respects_pagination(): void
    {
        $uniqueId = uniqid();
        for ($i = 0; $i < 30; $i++) {
            Role::factory()->create([
                'role_name' => 'Role '.$i.' '.$uniqueId,
                'slug' => 'role-'.$i.'-'.$uniqueId,
            ]);
        }

        $result = $this->repository->all();

        $this->assertLessThanOrEqual(15, $result->count()); // Default per page
    }

    public function test_create_handles_boolean_is_admin_saas(): void
    {
        $data = [
            'role_name' => 'Admin Role',
            'slug' => 'admin-role',
            'is_admin_saas' => true,
        ];

        $result = $this->repository->create($data);

        $this->assertTrue($result->is_admin_saas);
        $this->assertIsBool($result->is_admin_saas);
    }

    public function test_query_can_search_by_role_name(): void
    {
        $uniqueId = uniqid();
        Role::factory()->create(['role_name' => 'Administrator '.$uniqueId, 'slug' => 'administrator-'.$uniqueId]);
        Role::factory()->create(['role_name' => 'User '.$uniqueId, 'slug' => 'user-'.$uniqueId]);
        Role::factory()->create(['role_name' => 'Manager '.$uniqueId, 'slug' => 'manager-'.$uniqueId]);

        $result = $this->repository->query()
            ->where('role_name', 'like', '%Administrator%')
            ->get();

        $this->assertGreaterThanOrEqual(1, $result->count());
        foreach ($result as $item) {
            $this->assertStringContainsString('Administrator', $item->role_name);
        }
    }

    public function test_query_can_order_by_role_name(): void
    {
        $timestamp = time();
        $role1 = Role::factory()->create([
            'role_name' => 'Zebra Role '.$timestamp.'_1',
            'slug' => 'zebra-role-'.$timestamp.'_1',
        ]);
        $role2 = Role::factory()->create([
            'role_name' => 'Alpha Role '.$timestamp.'_2',
            'slug' => 'alpha-role-'.$timestamp.'_2',
        ]);
        $role3 = Role::factory()->create([
            'role_name' => 'Beta Role '.$timestamp.'_3',
            'slug' => 'beta-role-'.$timestamp.'_3',
        ]);

        $result = $this->repository->query()
            ->whereIn('role_id', [$role1->role_id, $role2->role_id, $role3->role_id])
            ->orderBy('role_name', 'asc')
            ->get();

        $this->assertEquals(3, $result->count());
        $roleNames = $result->pluck('role_name')->all();
        $this->assertStringContainsString('Alpha', $roleNames[0]);
    }
}
