<?php

namespace Tests\Unit\Repositories;

use App\Models\AnamnesisAnswer;
use App\Repositories\AnamnesisAnswerRepository;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AnamnesisAnswerRepositoryTest extends TestCase
{
    use RefreshDatabase;

    protected AnamnesisAnswerRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new AnamnesisAnswerRepository();
    }

    public function test_all_returns_paginated_results(): void
    {
        AnamnesisAnswer::factory()->count(5)->create();

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertGreaterThanOrEqual(5, $result->total());
    }

    public function test_find_returns_model_when_exists(): void
    {
        $answer = AnamnesisAnswer::factory()->create();

        $result = $this->repository->find($answer->anamnesis_answer_id);

        $this->assertInstanceOf(AnamnesisAnswer::class, $result);
        $this->assertEquals($answer->anamnesis_answer_id, $result->anamnesis_answer_id);
    }

    public function test_find_returns_null_when_not_exists(): void
    {
        $result = $this->repository->find(99999);

        $this->assertNull($result);
    }

    public function test_create_creates_new_model(): void
    {
        $data = [
            'business_id' => 1,
            'user_patient_id' => 1,
            'anamnesis_question_id' => 1,
            'answer_value' => 'Resposta teste',
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(AnamnesisAnswer::class, $result);
        $this->assertDatabaseHas('anamnesis_answers', [
            'anamnesis_answer_id' => $result->anamnesis_answer_id,
            'answer_value' => 'Resposta teste',
        ]);
    }

    public function test_update_modifies_existing_model(): void
    {
        $answer = AnamnesisAnswer::factory()->create(['answer_value' => 'Valor original']);

        $result = $this->repository->update($answer->anamnesis_answer_id, ['answer_value' => 'Valor atualizado']);

        $this->assertTrue($result);
        $this->assertDatabaseHas('anamnesis_answers', [
            'anamnesis_answer_id' => $answer->anamnesis_answer_id,
            'answer_value' => 'Valor atualizado',
        ]);
    }

    public function test_update_returns_false_when_not_exists(): void
    {
        $result = $this->repository->update(99999, ['answer_value' => 'teste']);

        $this->assertFalse($result);
    }

    public function test_delete_removes_model(): void
    {
        $answer = AnamnesisAnswer::factory()->create();

        $result = $this->repository->delete($answer->anamnesis_answer_id);

        $this->assertTrue($result);
        $this->assertSoftDeleted('anamnesis_answers', [
            'anamnesis_answer_id' => $answer->anamnesis_answer_id,
        ]);
    }

    public function test_delete_returns_false_when_not_exists(): void
    {
        $result = $this->repository->delete(99999);

        $this->assertFalse($result);
    }
}
