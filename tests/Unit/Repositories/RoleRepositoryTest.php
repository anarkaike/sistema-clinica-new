<?php

namespace Tests\Unit\Repositories;

use App\Models\Role;
use App\Repositories\RoleRepository;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RoleRepositoryTest extends TestCase
{
    use RefreshDatabase;

    protected RoleRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new RoleRepository;
    }

    public function test_all_returns_paginated_results(): void
    {
        Role::factory()->create();
        Role::factory()->create();

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertGreaterThanOrEqual(2, $result->total());
    }

    public function test_find_returns_role_when_exists(): void
    {
        $role = Role::factory()->create();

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
        $role = Role::factory()->create();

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
        $role = Role::factory()->create(['slug' => 'admin']);

        $result = $this->repository->query()
            ->where('slug', 'admin')
            ->first();

        $this->assertInstanceOf(Role::class, $result);
        $this->assertEquals($role->role_id, $result->role_id);
    }

    public function test_query_can_filter_by_slug(): void
    {
        Role::factory()->create(['slug' => 'admin']);
        Role::factory()->create(['slug' => 'user']);

        $result = $this->repository->query()
            ->where('slug', 'admin')
            ->get();

        $this->assertGreaterThanOrEqual(1, $result->count());
        foreach ($result as $item) {
            $this->assertEquals('admin', $item->slug);
        }
    }

    public function test_query_can_filter_by_is_admin_saas(): void
    {
        Role::factory()->create(['is_admin_saas' => true]);
        Role::factory()->create(['is_admin_saas' => false]);
        Role::factory()->create(['is_admin_saas' => false]);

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
        $role = Role::factory()->create();

        $result = $this->repository->find((string) $role->role_id);

        $this->assertInstanceOf(Role::class, $result);
        $this->assertEquals($role->role_id, $result->role_id);
    }

    public function test_update_handles_partial_data(): void
    {
        $role = Role::factory()->create([
            'role_name' => 'Original Name',
            'description' => 'Original Description',
        ]);

        $result = $this->repository->update($role->role_id, [
            'role_name' => 'Updated Name',
        ]);

        $this->assertTrue($result);
        $role->refresh();
        $this->assertEquals('Updated Name', $role->role_name);
        $this->assertEquals('Original Description', $role->description); // Preservado
    }

    public function test_all_respects_pagination(): void
    {
        Role::factory()->count(30)->create();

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
        Role::factory()->create(['role_name' => 'Administrator']);
        Role::factory()->create(['role_name' => 'User']);
        Role::factory()->create(['role_name' => 'Manager']);

        $result = $this->repository->query()
            ->where('role_name', 'like', '%Admin%')
            ->get();

        $this->assertGreaterThanOrEqual(1, $result->count());
        foreach ($result as $item) {
            $this->assertStringContainsString('Admin', $item->role_name);
        }
    }

    public function test_query_can_order_by_role_name(): void
    {
        Role::factory()->create(['role_name' => 'Zebra']);
        Role::factory()->create(['role_name' => 'Alpha']);
        Role::factory()->create(['role_name' => 'Beta']);

        $result = $this->repository->query()
            ->orderBy('role_name', 'asc')
            ->get();

        $this->assertGreaterThanOrEqual(3, $result->count());
        $this->assertEquals('Alpha', $result->first()->role_name);
    }
}
