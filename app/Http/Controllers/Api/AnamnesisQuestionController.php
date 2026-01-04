<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\AnamnesisQuestionRequest;
use App\Http\Requests\SyncAnamnesisQuestionsRequest;
use App\Http\Resources\AnamnesisQuestionResource;
use App\Models\AnamnesisQuestion;
use App\Services\TenantContext;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Carbon;
use Orion\Http\Requests\Request;

class AnamnesisQuestionController extends ResourceController
{
    use SyncableController;

    protected $model = AnamnesisQuestion::class;

    protected $request = AnamnesisQuestionRequest::class;

    /**
     * Desabilita filtro de tenant padrão porque perguntas globais não têm business_id
     * Filtros serão aplicados manualmente conforme necessário
     */
    protected function businessFilterEnabled(): bool
    {
        return false;
    }

    public function searchableBy(): array
    {
        return ['question_text'];
    }

    public function filterableBy(): array
    {
        return [
            'anamnesis_question_id',
            'market_vertical_id',
            'created_by_business_id',
            'created_by_business_unit_id',
            'question_type',
            'is_required',
            'is_active',
            'created_at',
            'updated_at',
        ];
    }

    public function sortableBy(): array
    {
        return ['display_order', 'question_text', 'created_at', 'updated_at'];
    }

    /**
     * Lista perguntas globais (sem created_by_business_id nem created_by_business_unit_id)
     */
    public function globals(Request $request): JsonResponse
    {
        $query = AnamnesisQuestion::query()
            ->whereNull('created_by_business_id')
            ->whereNull('created_by_business_unit_id')
            ->orderBy('display_order');

        $questions = $query->get();

        return response()->json([
            'data' => AnamnesisQuestionResource::collection($questions),
        ]);
    }

    /**
     * Lista perguntas ativas consolidadas para um business/unit.
     *
     * Consolidação segue a hierarquia:
     * 1. Perguntas criadas diretamente pela unit (se businessUnitId fornecido)
     * 2. Perguntas criadas diretamente pelo business
     * 3. Perguntas globais ativadas via AnamnesisQuestionScope para o business/unit
     *
     * Perguntas com scope podem ter customizações (texto, opções, obrigatoriedade).
     */
    public function active(Request $request): JsonResponse
    {
        $ctx = TenantContext::fromRequest($request);
        $businessId = $ctx->businessId();
        $businessUnitId = $request->header('X-Business-Unit-Id')
            ? (int) $request->header('X-Business-Unit-Id')
            : null;

        $consolidatedQuestions = $this->getConsolidatedQuestions($businessId, $businessUnitId);

        return response()->json([
            'data' => $consolidatedQuestions,
        ]);
    }

    /**
     * Obtém perguntas consolidadas considerando herança e scopes.
     */
    protected function getConsolidatedQuestions(?int $businessId, ?int $businessUnitId): array
    {
        $questions = collect();
        $addedQuestionIds = [];

        // 1. Perguntas criadas diretamente pela unit (prioridade máxima)
        if ($businessUnitId) {
            $unitQuestions = AnamnesisQuestion::query()
                ->where('created_by_business_unit_id', $businessUnitId)
                ->where('is_active', true)
                ->orderBy('display_order')
                ->get();

            foreach ($unitQuestions as $q) {
                $questions->push($this->formatQuestion($q));
                $addedQuestionIds[] = $q->anamnesis_question_id;
            }
        }

        // 2. Perguntas criadas diretamente pelo business (não duplicar se já adicionadas)
        if ($businessId) {
            $businessQuestions = AnamnesisQuestion::query()
                ->where('created_by_business_id', $businessId)
                ->whereNull('created_by_business_unit_id')
                ->where('is_active', true)
                ->whereNotIn('anamnesis_question_id', $addedQuestionIds)
                ->orderBy('display_order')
                ->get();

            foreach ($businessQuestions as $q) {
                $questions->push($this->formatQuestion($q));
                $addedQuestionIds[] = $q->anamnesis_question_id;
            }
        }

        // 3. Perguntas globais ativadas via scope para este business/unit
        $scopeQuery = \App\Models\AnamnesisQuestionScope::query()
            ->with('question')
            ->where('is_active', true)
            ->whereNotIn('question_id', $addedQuestionIds);

        if ($businessUnitId) {
            // Scopes específicos da unit têm prioridade sobre scopes do business
            $scopeQuery->where(function (Builder $q) use ($businessId, $businessUnitId) {
                $q->where('business_unit_id', $businessUnitId)
                    ->orWhere(function (Builder $q2) use ($businessId) {
                        $q2->where('business_id', $businessId)
                            ->whereNull('business_unit_id');
                    });
            });
        } elseif ($businessId) {
            $scopeQuery->where('business_id', $businessId)
                ->whereNull('business_unit_id');
        }

        $scopes = $scopeQuery->orderBy('display_order')->get();

        // Agrupar scopes por question_id para priorizar unit sobre business
        $scopesByQuestion = $scopes->groupBy('question_id');

        foreach ($scopesByQuestion as $questionId => $questionScopes) {
            if (in_array($questionId, $addedQuestionIds)) {
                continue;
            }

            // Priorizar scope da unit sobre scope do business
            $scope = $questionScopes->first(fn ($s) => $s->business_unit_id === $businessUnitId)
                ?? $questionScopes->first();

            if ($scope && $scope->question && $scope->question->is_active) {
                $questions->push($this->formatQuestionWithScope($scope->question, $scope));
                $addedQuestionIds[] = $questionId;
            }
        }

        // Ordenar por display_order
        return $questions->sortBy('display_order')->values()->toArray();
    }

    /**
     * Formata uma pergunta para resposta da API.
     */
    protected function formatQuestion(AnamnesisQuestion $question): array
    {
        return [
            'id' => $question->anamnesis_question_id,
            'market_vertical_id' => $question->market_vertical_id,
            'created_by_business_id' => $question->created_by_business_id,
            'created_by_business_unit_id' => $question->created_by_business_unit_id,
            'question_text' => $question->question_text,
            'question_type' => $question->question_type,
            'options' => $question->options,
            'display_order' => $question->display_order,
            'is_required' => (bool) $question->is_required,
            'is_active' => (bool) $question->is_active,
            'is_global' => false,
            'scope_id' => null,
            'created_at' => $question->created_at?->toIso8601String(),
            'updated_at' => $question->updated_at?->toIso8601String(),
        ];
    }

    /**
     * Formata uma pergunta global com customizações do scope.
     */
    protected function formatQuestionWithScope(AnamnesisQuestion $question, \App\Models\AnamnesisQuestionScope $scope): array
    {
        return [
            'id' => $question->anamnesis_question_id,
            'market_vertical_id' => $question->market_vertical_id,
            'created_by_business_id' => $question->created_by_business_id,
            'created_by_business_unit_id' => $question->created_by_business_unit_id,
            'question_text' => $scope->question_text_custom ?? $question->question_text,
            'question_type' => $scope->question_type_custom ?? $question->question_type,
            'options' => $scope->options_custom ?? $question->options,
            'display_order' => $scope->display_order ?? $question->display_order,
            'is_required' => $scope->is_required_custom ?? (bool) $question->is_required,
            'is_active' => (bool) $scope->is_active,
            'is_global' => true,
            'scope_id' => $scope->scope_id,
            'created_at' => $question->created_at?->toIso8601String(),
            'updated_at' => $question->updated_at?->toIso8601String(),
        ];
    }

    protected function buildFetchQueryBase(Request $request, array $requestedRelations): Builder
    {
        // Permite filtrar por created_by_business_id e created_by_business_unit_id manualmente
        // via query string, mas não força filtro de tenant
        return parent::buildFetchQueryBase($request, $requestedRelations);
    }

    public function sync(SyncAnamnesisQuestionsRequest $request)
    {
        $validated = $request->validated();
        $businessId = isset($validated['business_id']) ? (int) $validated['business_id'] : null;
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        // AnamnesisQuestion não tem business_id direto, filtra por created_by_business_id
        $changedQuery = AnamnesisQuestion::query()
            ->changedSince($since)
            ->excludeIds($excludeIds);

        if ($businessId) {
            $changedQuery->where(function ($q) use ($businessId) {
                $q->where('created_by_business_id', $businessId)
                    ->orWhereNull('created_by_business_id'); // Inclui globais
            });
        }

        $deletedQuery = AnamnesisQuestion::query()
            ->select(['anamnesis_questions.anamnesis_question_id as id', 'anamnesis_questions.deleted_at'])
            ->onlyDeleted()
            ->when($since, function ($q) use ($since) {
                $q->where('anamnesis_questions.deleted_at', '>=', $since);
            });

        if ($businessId) {
            $deletedQuery->where(function ($q) use ($businessId) {
                $q->where('created_by_business_id', $businessId)
                    ->orWhereNull('created_by_business_id');
            });
        }

        return response()->json([
            'changed' => AnamnesisQuestionResource::collection($changedQuery->get()),
            'deleted' => $deletedQuery->get(),
            'serverTime' => Carbon::now()->toIso8601String(),
        ]);
    }
}
