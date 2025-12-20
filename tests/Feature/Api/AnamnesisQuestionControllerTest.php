<?php

namespace Tests\Feature\Api;

use App\Models\AnamnesisQuestion;
use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AnamnesisQuestionControllerTest extends TestCase
{
    use RefreshDatabase;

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
        
        $question1 = AnamnesisQuestion::factory()->create(['created_by_business_id' => $ctx['business']->business_id]);
        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $question2 = AnamnesisQuestion::factory()->create(['created_by_business_id' => $business2->business_id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/anamnesis-questions?created_by_business_id='.$ctx['business']->business_id);

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
        $this->assertSame($ctx['business']->business_id, $data[0]['created_by_business_id']);
    }

    public function test_store_creates_anamnesis_question(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'created_by_business_id' => $ctx['business']->business_id,
            'question_text' => 'Você tem alguma alergia?',
            'question_type' => 'text',
            'is_required' => true,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/anamnesis-questions', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('anamnesis_questions', [
            'created_by_business_id' => $ctx['business']->business_id,
            'question_text' => 'Você tem alguma alergia?',
            'question_type' => 'text',
        ]);
    }

    public function test_store_validates_required_fields(): void
    {
        $ctx = $this->bootTenant();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/anamnesis-questions', []);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['market_vertical_id', 'created_by_business_id', 'question_text', 'question_type']);
    }

    public function test_update_modifies_anamnesis_question(): void
    {
        $ctx = $this->bootTenant();
        $question = AnamnesisQuestion::factory()->create(['created_by_business_id' => $ctx['business']->business_id]);

        $payload = [
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'created_by_business_id' => $ctx['business']->business_id,
            'question_text' => 'Pergunta atualizada',
            'question_type' => 'text',
            'is_required' => false,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/anamnesis-questions/'.$question->anamnesis_question_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('anamnesis_questions', [
            'anamnesis_question_id' => $question->anamnesis_question_id,
            'question_text' => 'Pergunta atualizada',
            'is_required' => false,
        ]);
    }

    public function test_delete_removes_anamnesis_question(): void
    {
        $ctx = $this->bootTenant();
        $question = AnamnesisQuestion::factory()->create(['created_by_business_id' => $ctx['business']->business_id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/anamnesis-questions/'.$question->anamnesis_question_id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('anamnesis_questions', [
            'anamnesis_question_id' => $question->anamnesis_question_id,
        ]);
    }

    public function test_show_returns_anamnesis_question(): void
    {
        $ctx = $this->bootTenant();
        $question = AnamnesisQuestion::factory()->create([
            'created_by_business_id' => $ctx['business']->business_id,
            'question_text' => 'Pergunta para visualizar',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/anamnesis-questions/'.$question->anamnesis_question_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.anamnesis_question_id', $question->anamnesis_question_id);
        $res->assertJsonPath('data.question_text', 'Pergunta para visualizar');
    }
}
