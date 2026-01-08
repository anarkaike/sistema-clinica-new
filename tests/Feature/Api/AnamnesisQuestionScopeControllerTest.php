<?php

namespace Tests\Feature\Api;

use App\Models\AnamnesisQuestion;
use App\Models\AnamnesisQuestionScope;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class AnamnesisQuestionScopeControllerTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => $businessUnit->business_unit_id]);
        $token = $user->createToken('test')->plainTextToken;

        return compact('mv', 'plan', 'business', 'businessUnit', 'user', 'role', 'token');
    }

    public function test_index_filters_by_business_id(): void
    {
        $ctx = $this->bootTenant();
        $question = AnamnesisQuestion::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'created_by_business_id' => $ctx['business']->business_id,
            'created_by_business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $scope1 = AnamnesisQuestionScope::factory()->create([
            'question_id' => $question->anamnesis_question_id,
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $scope2 = AnamnesisQuestionScope::factory()->create([
            'question_id' => $question->anamnesis_question_id,
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/anamnesis-question-scopes?business_id='.$ctx['business']->business_id);

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
        $this->assertSame($ctx['business']->business_id, $data[0]['business_id']);
    }

    public function test_store_creates_anamnesis_question_scope(): void
    {
        $ctx = $this->bootTenant();
        $question = AnamnesisQuestion::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'created_by_business_id' => $ctx['business']->business_id,
            'created_by_business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $payload = [
            'question_id' => $question->anamnesis_question_id,
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'question_text_custom' => 'Texto customizado',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/anamnesis-question-scopes', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('anamnesis_question_scopes', [
            'question_id' => $question->anamnesis_question_id,
            'business_id' => $ctx['business']->business_id,
            'question_text_custom' => 'Texto customizado',
        ]);
    }

    public function test_update_modifies_anamnesis_question_scope(): void
    {
        $ctx = $this->bootTenant();
        $question = AnamnesisQuestion::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'created_by_business_id' => $ctx['business']->business_id,
            'created_by_business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);
        $scope = AnamnesisQuestionScope::factory()->create([
            'question_id' => $question->anamnesis_question_id,
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $payload = [
            'question_id' => $question->anamnesis_question_id,
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'question_text_custom' => 'Texto atualizado',
            'is_active' => false,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/anamnesis-question-scopes/'.$scope->scope_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('anamnesis_question_scopes', [
            'scope_id' => $scope->scope_id,
            'question_text_custom' => 'Texto atualizado',
            'is_active' => false,
        ]);
    }

    public function test_delete_removes_anamnesis_question_scope(): void
    {
        $ctx = $this->bootTenant();
        $question = AnamnesisQuestion::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'created_by_business_id' => $ctx['business']->business_id,
            'created_by_business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);
        $scope = AnamnesisQuestionScope::factory()->create([
            'question_id' => $question->anamnesis_question_id,
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/anamnesis-question-scopes/'.$scope->scope_id);

        $res->assertStatus(200);
        $this->assertDatabaseMissing('anamnesis_question_scopes', [
            'scope_id' => $scope->scope_id,
        ]);
    }

    public function test_show_returns_anamnesis_question_scope(): void
    {
        $ctx = $this->bootTenant();
        $question = AnamnesisQuestion::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'created_by_business_id' => $ctx['business']->business_id,
            'created_by_business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);
        $scope = AnamnesisQuestionScope::factory()->create([
            'question_id' => $question->anamnesis_question_id,
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'question_text_custom' => 'Texto para visualizar',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/anamnesis-question-scopes/'.$scope->scope_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.id', $scope->scope_id);
        $res->assertJsonPath('data.question_text_custom', 'Texto para visualizar');
    }
}
