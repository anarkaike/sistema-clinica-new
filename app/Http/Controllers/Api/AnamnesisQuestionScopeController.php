<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\AnamnesisQuestionScopeRequest;
use App\Http\Requests\SyncAnamnesisQuestionScopesRequest;
use App\Models\AnamnesisQuestionScope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;
use Orion\Http\Requests\Request;

class AnamnesisQuestionScopeController extends ResourceController
{
    use SyncableController;

    protected $model = AnamnesisQuestionScope::class;

    protected $request = AnamnesisQuestionScopeRequest::class;

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds'];
    }

    protected function buildFetchQueryBase(\Orion\Http\Requests\Request $request, array $requestedRelations): Builder
    {
        return parent::buildFetchQueryBase($request, $requestedRelations);
    }

    public function resolveStandardOperationKey(\Orion\Http\Requests\Request $request): string
    {
        return parent::resolveStandardOperationKey($request);
    }

    public function requestedRelations(Request $request): array
    {
        return [
            'question',
            'business',
            'businessUnit',
        ];
    }

    public function alwaysIncludes(): array
    {
        return [
            'question',
            'business',
            'businessUnit',
        ];
    }

    public function sync(SyncAnamnesisQuestionScopesRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        // AnamnesisQuestionScope não tem SoftDeletes
        $changedQuery = AnamnesisQuestionScope::query()
            ->forBusiness($businessId)
            ->changedSince($since)
            ->excludeIds($excludeIds);

        return response()->json([
            'changed' => \App\Http\Resources\AnamnesisQuestionScopeResource::collection($changedQuery->get()),
            'deleted' => [],
            'serverTime' => Carbon::now()->toIso8601String(),
        ]);
    }
}
