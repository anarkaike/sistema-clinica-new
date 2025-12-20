<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\PatientRequest;
use App\Models\UserPatient;
use App\Repositories\Contracts\UserPatientRepositoryInterface;
use App\Services\TenantContext;
use App\Support\SearchBuilder;
use App\Support\SyncValidator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;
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
        $query = parent::buildFetchQueryBase($request, $requestedRelations)->with(['user']);
        $ctx = TenantContext::fromRequest($request);
        $businessId = (int) ($ctx->businessId() ?: 0);
        if ($businessId) {
            $query->whereHas('user', function ($q) use ($businessId) {
                $q->whereExists(function ($sub) use ($businessId) {
                    $sub->select(DB::raw(1))
                        ->from('memberships')
                        ->whereColumn('memberships.user_id', 'users.id')
                        ->where('memberships.business_id', $businessId);
                });
            });
        }
        $term = $request->get('search');
        if ($term) {
            $query->whereHas('user', function ($q) use ($term) {
                SearchBuilder::applyLike($q, ['name', 'email', 'phone'], $term);
            });
        }

        return $query;
    }

    public function sync(\Illuminate\Http\Request $request)
    {
        $validated = SyncValidator::validate($request, false);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];
        $changedQuery = $this->repository->query()->with('user')->changedSince($since)->excludeIds($excludeIds);
        $deletedQuery = $this->repository->query()->select(['user_patients.user_patient_id as id', 'user_patients.deleted_at'])->onlyDeleted()->when($since, function ($q) use ($since) {
            $q->where('user_patients.deleted_at', '>=', $since);
        });

        return response()->json([
            'changed' => \App\Http\Resources\PatientResource::collection($changedQuery->get()),
            'deleted' => $deletedQuery->get(),
            'serverTime' => Carbon::now()->toIso8601String(),
        ]);
    }
}
