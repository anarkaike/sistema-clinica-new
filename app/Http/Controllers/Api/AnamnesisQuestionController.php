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
     * Lista perguntas ativas consolidadas para um business/unit
     */
    public function active(Request $request): JsonResponse
    {
        $ctx = TenantContext::fromRequest($request);
        $businessId = $ctx->businessId();
        $businessUnitId = $request->header('X-Business-Unit-Id')
            ? (int) $request->header('X-Business-Unit-Id')
            : null;

        // TODO: Implementar lógica de consolidação considerando scopes e heranças
        // Por enquanto retorna apenas perguntas criadas diretamente
        $query = AnamnesisQuestion::query()
            ->where(function (Builder $q) use ($businessId, $businessUnitId) {
                // Globais ativadas via scopes (será implementado depois)
                // Por enquanto, retorna perguntas criadas pelo business/unit
                if ($businessUnitId) {
                    $q->where('created_by_business_unit_id', $businessUnitId);
                } elseif ($businessId) {
                    $q->where('created_by_business_id', $businessId)
                        ->whereNull('created_by_business_unit_id');
                }
            })
            ->where('is_active', true)
            ->orderBy('display_order');

        $questions = $query->get();

        return response()->json([
            'data' => AnamnesisQuestionResource::collection($questions),
        ]);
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
