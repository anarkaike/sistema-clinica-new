<?php

namespace Tests\Unit\Repositories;

use App\Models\User;
use App\Repositories\UserRepository;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class UserRepositoryTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected UserRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new UserRepository();
    }

    public function test_all_returns_paginated_results(): void
    {
        User::factory()->count(5)->create();

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertGreaterThanOrEqual(5, $result->total());
    }

    public function test_find_returns_model_when_exists(): void
    {
        $user = User::factory()->create();

        $result = $this->repository->find($user->id);

        $this->assertInstanceOf(User::class, $result);
        $this->assertEquals($user->id, $result->id);
    }

    public function test_find_returns_null_when_not_exists(): void
    {
        $result = $this->repository->find(99999);

        $this->assertNull($result);
    }

    public function test_create_creates_new_model(): void
    {
        $data = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => bcrypt('password'),
            'is_active' => true,
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(User::class, $result);
        $this->assertDatabaseHas('users', [
            'id' => $result->id,
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
        ]);
    }

    public function test_update_modifies_existing_model(): void
    {
        $user = User::factory()->create(['name' => 'Nome Original']);

        $result = $this->repository->update($user->id, ['name' => 'Nome Atualizado']);

        $this->assertTrue($result);
        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'name' => 'Nome Atualizado',
        ]);
    }

    public function test_update_returns_false_when_not_exists(): void
    {
        $result = $this->repository->update(99999, ['name' => 'teste']);

        $this->assertFalse($result);
    }

    public function test_delete_removes_model(): void
    {
        $user = User::factory()->create();

        $result = $this->repository->delete($user->id);

        $this->assertTrue($result);
        $this->assertSoftDeleted('users', [
            'id' => $user->id,
        ]);
    }

    public function test_delete_returns_false_when_not_exists(): void
    {
        $result = $this->repository->delete(99999);

        $this->assertFalse($result);
    }
}
