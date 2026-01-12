<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\PatientRequest;
use App\Http\Requests\SyncPatientsRequest;
use App\Models\UserPatient;
use App\Repositories\Contracts\UserPatientRepositoryInterface;
use App\Services\TenantContext;
use App\Support\SearchBuilder;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class PatientController extends ResourceController
{
    use SyncableController;

    public function __construct(
        protected UserPatientRepositoryInterface $repository
    ) {
        parent::__construct();
    }

    protected $model = UserPatient::class;

    protected $request = PatientRequest::class;

    protected function businessFilterEnabled(): bool
    {
        return true;
    }

    protected function businessScopeMethod(): ?string
    {
        return null;
    }

    protected function buildFetchQueryBase(\Orion\Http\Requests\Request $request, array $requestedRelations): Builder
    {
        $query = parent::buildFetchQueryBase($request, $requestedRelations);

        // Apply optimized eager loading
        $query = \App\Services\QueryOptimizationService::optimizePatientsQuery($query);

        $ctx = TenantContext::fromRequest($request);
        $businessId = (int) ($ctx->businessId() ?: 0);

        if ($businessId) {
            // Optimized business filter using JOIN instead of subquery
            $query->join('users', 'user_patients.user_id', '=', 'users.id')
                  ->join('memberships', 'users.id', '=', 'memberships.user_id')
                  ->where('memberships.business_id', $businessId)
                  ->select('user_patients.*'); // Avoid column conflicts
        }

        $term = $request->get('search');
        if ($term) {
            $query->whereHas('user', function ($q) use ($term) {
                SearchBuilder::applyLike($q, ['name', 'email', 'phone'], $term);
            });
        }

        return $query;
    }

    public function sync(SyncPatientsRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        // Cache key for sync results
        $cacheKey = "patient_sync:{$businessId}:" . md5(serialize($validated));

        return Cache::remember($cacheKey, 60, function () use ($businessId, $since, $excludeIds) {
            // Optimized query using JOINs instead of subqueries
            $changedQuery = \App\Services\QueryOptimizationService::optimizePatientsQuery(UserPatient::query())
                ->join('users', 'user_patients.user_id', '=', 'users.id')
                ->join('memberships', 'users.id', '=', 'memberships.user_id')
                ->where('memberships.business_id', $businessId)
                ->select('user_patients.*')
                ->changedSince($since)
                ->excludeIds($excludeIds);

            $deletedQuery = UserPatient::query()
                ->select(['user_patients.user_patient_id as id', 'user_patients.deleted_at'])
                ->join('users', 'user_patients.user_id', '=', 'users.id')
                ->join('memberships', 'users.id', '=', 'memberships.user_id')
                ->where('memberships.business_id', $businessId)
                ->onlyDeleted()
                ->when($since, function ($q) use ($since) {
                    $q->where('user_patients.deleted_at', '>=', $since);
                });

            return [
                'changed' => \App\Http\Resources\PatientResource::collection($changedQuery->get()),
                'deleted' => $deletedQuery->get(),
                'serverTime' => Carbon::now()->toIso8601String(),
            ];
        });
    }
}
