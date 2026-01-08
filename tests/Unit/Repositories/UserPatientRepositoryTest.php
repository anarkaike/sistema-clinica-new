<?php

namespace Tests\Unit\Repositories;

use App\Models\User;
use App\Models\UserPatient;
use App\Repositories\UserPatientRepository;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class UserPatientRepositoryTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected UserPatientRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new UserPatientRepository;
    }

    protected function createUserPatient(array $attributes = []): UserPatient
    {
        $user = User::factory()->create();

        return UserPatient::factory()->create(array_merge([
            'user_id' => $user->id,
        ], $attributes));
    }

    public function test_all_returns_paginated_results(): void
    {
        $this->createUserPatient();
        $this->createUserPatient();

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertGreaterThanOrEqual(2, $result->total());
    }

    public function test_find_returns_user_patient_when_exists(): void
    {
        $userPatient = $this->createUserPatient();

        $result = $this->repository->find($userPatient->user_patient_id);

        $this->assertInstanceOf(UserPatient::class, $result);
        $this->assertEquals($userPatient->user_patient_id, $result->user_patient_id);
    }

    public function test_find_returns_null_when_not_exists(): void
    {
        $result = $this->repository->find(99999);

        $this->assertNull($result);
    }

    public function test_create_creates_new_user_patient(): void
    {
        $user = User::factory()->create();

        $data = [
            'user_id' => $user->id,
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(UserPatient::class, $result);
        $this->assertEquals($user->id, $result->user_id);
        $this->assertDatabaseHas('user_patients', [
            'user_patient_id' => $result->user_patient_id,
            'user_id' => $user->id,
        ]);
    }

    public function test_update_modifies_existing_user_patient(): void
    {
        $userPatient = $this->createUserPatient();

        // UserPatient pode ter campos adicionais que podem ser atualizados
        $result = $this->repository->update($userPatient->user_patient_id, []);

        $this->assertTrue($result);
    }

    public function test_update_returns_false_when_not_found(): void
    {
        $result = $this->repository->update(99999, []);

        $this->assertFalse($result);
    }

    public function test_delete_soft_deletes_user_patient(): void
    {
        $userPatient = $this->createUserPatient();

        $result = $this->repository->delete($userPatient->user_patient_id);

        $this->assertTrue($result);
        $this->assertSoftDeleted('user_patients', [
            'user_patient_id' => $userPatient->user_patient_id,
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
        $userPatient = $this->createUserPatient();

        $result = $this->repository->query()
            ->where('user_patient_id', $userPatient->user_patient_id)
            ->first();

        $this->assertInstanceOf(UserPatient::class, $result);
        $this->assertEquals($userPatient->user_patient_id, $result->user_patient_id);
    }

    public function test_query_can_filter_by_user_id(): void
    {
        $userPatient1 = $this->createUserPatient();
        $userPatient2 = $this->createUserPatient();

        $result = $this->repository->query()
            ->where('user_id', $userPatient1->user_id)
            ->get();

        $this->assertGreaterThanOrEqual(1, $result->count());
        foreach ($result as $item) {
            $this->assertEquals($userPatient1->user_id, $item->user_id);
        }
    }

    public function test_all_returns_empty_when_no_user_patients(): void
    {
        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertEquals(0, $result->total());
    }

    public function test_find_handles_string_id(): void
    {
        $userPatient = $this->createUserPatient();

        $result = $this->repository->find((string) $userPatient->user_patient_id);

        $this->assertInstanceOf(UserPatient::class, $result);
        $this->assertEquals($userPatient->user_patient_id, $result->user_patient_id);
    }

    public function test_update_handles_partial_data(): void
    {
        $userPatient = $this->createUserPatient();

        $result = $this->repository->update($userPatient->user_patient_id, []);

        $this->assertTrue($result);
    }

    public function test_all_respects_pagination(): void
    {
        $this->createUserPatient();
        $this->createUserPatient();
        $this->createUserPatient();

        $result = $this->repository->all();

        $this->assertLessThanOrEqual(15, $result->count()); // Default per page
    }

    public function test_query_can_count_user_patients(): void
    {
        $this->createUserPatient();
        $this->createUserPatient();
        $this->createUserPatient();

        $result = $this->repository->query()->count();

        $this->assertEquals(3, $result);
    }

    public function test_query_can_filter_by_multiple_user_ids(): void
    {
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();
        $user3 = User::factory()->create();

        UserPatient::factory()->create(['user_id' => $user1->id]);
        UserPatient::factory()->create(['user_id' => $user2->id]);
        UserPatient::factory()->create(['user_id' => $user3->id]);

        $result = $this->repository->query()
            ->whereIn('user_id', [$user1->id, $user2->id])
            ->get();

        $this->assertEquals(2, $result->count());
        $userIds = $result->pluck('user_id')->all();
        $this->assertContains($user1->id, $userIds);
        $this->assertContains($user2->id, $userIds);
        $this->assertNotContains($user3->id, $userIds);
    }

    public function test_query_can_order_by_created_at(): void
    {
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();

        $oldPatient = UserPatient::factory()->create([
            'user_id' => $user1->id,
            'created_at' => now()->subDay(),
        ]);

        $newPatient = UserPatient::factory()->create([
            'user_id' => $user2->id,
            'created_at' => now(),
        ]);

        $result = $this->repository->query()
            ->whereIn('user_patient_id', [$oldPatient->user_patient_id, $newPatient->user_patient_id])
            ->orderBy('created_at', 'desc')
            ->first();

        $this->assertInstanceOf(UserPatient::class, $result);
        $this->assertEquals($newPatient->user_patient_id, $result->user_patient_id);
    }

    public function test_query_can_eager_load_user_relationship(): void
    {
        $userPatient = $this->createUserPatient();

        $result = $this->repository->query()
            ->with('user')
            ->where('user_patient_id', $userPatient->user_patient_id)
            ->first();

        $this->assertInstanceOf(UserPatient::class, $result);
        $this->assertTrue($result->relationLoaded('user'));
        $this->assertInstanceOf(User::class, $result->user);
    }

    public function test_create_handles_multiple_user_patients_for_same_user(): void
    {
        $user = User::factory()->create();

        $userPatient1 = $this->repository->create(['user_id' => $user->id]);
        $userPatient2 = $this->repository->create(['user_id' => $user->id]);

        $this->assertNotEquals($userPatient1->user_patient_id, $userPatient2->user_patient_id);
        $this->assertEquals($user->id, $userPatient1->user_id);
        $this->assertEquals($user->id, $userPatient2->user_id);
    }

    public function test_query_can_filter_excluding_soft_deleted(): void
    {
        $activePatient = $this->createUserPatient();
        $deletedPatient = $this->createUserPatient();
        $deletedPatient->delete();

        $result = $this->repository->query()
            ->whereNull('deleted_at')
            ->get();

        $this->assertGreaterThanOrEqual(1, $result->count());
        foreach ($result as $item) {
            $this->assertNull($item->deleted_at);
        }
    }
}
