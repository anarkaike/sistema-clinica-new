<?php

namespace App\Http\Controllers\Api;

use App\Models\UserPatient;
use App\Http\Requests\PatientRequest;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;
use App\Http\Controllers\Concerns\SyncableController;

class PatientController extends ResourceController
{
    use SyncableController;

    protected $model = UserPatient::class;
    protected $request = PatientRequest::class;
    protected function businessFilterEnabled(): bool { return true; }
    protected function businessScopeMethod(): ?string { return null; }

    protected function buildFetchQueryBase(\Orion\Http\Requests\Request $request, array $requestedRelations): Builder
    {
        $query = parent::buildFetchQueryBase($request, $requestedRelations)->with(['user']);
        $term = $request->get('search');
        if ($term) {
            $t = strtolower($term);
            $query->whereHas('user', function ($q) use ($t) {
                $q->whereRaw('LOWER(name) LIKE ?', ['%'.$t.'%'])
                  ->orWhereRaw('LOWER(email) LIKE ?', ['%'.$t.'%'])
                  ->orWhereRaw('LOWER(phone) LIKE ?', ['%'.$t.'%']);
            });
        }
        return $query;
    }

    public function sync(\Illuminate\Http\Request $request)
    {
        $validated = $request->validate(['updated_since' => 'date', 'exclude_ids' => 'array']);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];
        $changedQuery = UserPatient::query()->with('user')->changedSince($since)->excludeIds($excludeIds);
        $deletedQuery = UserPatient::query()->select(['user_patients.user_patient_id as id', 'user_patients.deleted_at'])->onlyDeleted()->when($since, function ($q) use ($since) {
            $q->where('user_patients.deleted_at', '>=', $since);
        });
        return response()->json([
            'changed' => \App\Http\Resources\PatientResource::collection($changedQuery->get()),
            'deleted' => $deletedQuery->get(),
            'serverTime' => Carbon::now()->toIso8601String(),
        ]);
    }
}
