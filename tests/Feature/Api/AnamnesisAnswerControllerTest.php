<?php

namespace Tests\Feature\Api;

use App\Models\AnamnesisAnswer;
use App\Models\AnamnesisQuestion;
use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use App\Models\UserPatient;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AnamnesisAnswerControllerTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
    }

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);
        $token = $user->createToken('test')->plainTextToken;

        return compact('mv', 'plan', 'business', 'user', 'role', 'token');
    }

    public function test_index_filters_by_business_id(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $question = AnamnesisQuestion::factory()->create(['created_by_business_id' => $ctx['business']->business_id]);
        
        $answer1 = AnamnesisAnswer::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'anamnesis_question_id' => $question->anamnesis_question_id,
            'answer_value' => 'Resposta 1',
        ]);

        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $answer2 = AnamnesisAnswer::factory()->create([
            'business_id' => $business2->business_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'anamnesis_question_id' => $question->anamnesis_question_id,
            'answer_value' => 'Resposta 2',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/anamnesis-answers?business_id='.$ctx['business']->business_id);

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertCount(1, $data);
        $this->assertSame($ctx['business']->business_id, $data[0]['business_id']);
    }

    public function test_store_creates_anamnesis_answer(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $question = AnamnesisQuestion::factory()->create(['created_by_business_id' => $ctx['business']->business_id]);

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'anamnesis_question_id' => $question->anamnesis_question_id,
            'answer_value' => 'Resposta teste',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/anamnesis-answers', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('anamnesis_answers', [
            'business_id' => $ctx['business']->business_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'anamnesis_question_id' => $question->anamnesis_question_id,
            'answer_value' => 'Resposta teste',
        ]);
    }

    public function test_store_validates_required_fields(): void
    {
        $ctx = $this->bootTenant();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/anamnesis-answers', []);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['business_id', 'user_patient_id', 'anamnesis_question_id', 'answer_value']);
    }

    public function test_update_modifies_anamnesis_answer(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $question = AnamnesisQuestion::factory()->create(['created_by_business_id' => $ctx['business']->business_id]);
        $answer = AnamnesisAnswer::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'anamnesis_question_id' => $question->anamnesis_question_id,
            'answer_value' => 'Resposta original',
        ]);

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'anamnesis_question_id' => $question->anamnesis_question_id,
            'answer_value' => 'Resposta atualizada',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/anamnesis-answers/'.$answer->anamnesis_answer_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('anamnesis_answers', [
            'anamnesis_answer_id' => $answer->anamnesis_answer_id,
            'answer_value' => 'Resposta atualizada',
        ]);
    }

    public function test_delete_removes_anamnesis_answer(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $question = AnamnesisQuestion::factory()->create(['created_by_business_id' => $ctx['business']->business_id]);
        $answer = AnamnesisAnswer::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'anamnesis_question_id' => $question->anamnesis_question_id,
            'answer_value' => 'Resposta para deletar',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/anamnesis-answers/'.$answer->anamnesis_answer_id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('anamnesis_answers', [
            'anamnesis_answer_id' => $answer->anamnesis_answer_id,
        ]);
    }

    public function test_show_returns_anamnesis_answer(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $question = AnamnesisQuestion::factory()->create(['created_by_business_id' => $ctx['business']->business_id]);
        $answer = AnamnesisAnswer::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'anamnesis_question_id' => $question->anamnesis_question_id,
            'answer_value' => 'Resposta para visualizar',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/anamnesis-answers/'.$answer->anamnesis_answer_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.anamnesis_answer_id', $answer->anamnesis_answer_id);
        $res->assertJsonPath('data.answer_value', 'Resposta para visualizar');
    }
}
