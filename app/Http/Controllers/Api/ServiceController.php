<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\Service;
use App\Http\Requests\ServiceRequest;
use App\Http\Requests\SyncServicesRequest;
use Illuminate\Support\Carbon;
use Illuminate\Database\Eloquent\Builder;

class ServiceController extends ResourceController
{
    protected $model = Service::class;
    protected $request = ServiceRequest::class;

    public function __construct()
    {
        $this->authorizeResource(Service::class, 'service');
    }

    public function searchableBy(): array
    {
        return ['name','description'];
    }

    protected function buildFetchQueryBase(\Orion\Http\Requests\Request $request, array $requestedRelations): Builder
    {
        $query = parent::buildFetchQueryBase($request, $requestedRelations);
        $term = $request->get('search');
        return $query->search($term);
    }

    public function filterableBy(): array
    {
        return ['service_id','name','description','created_at','updated_at','business_id'];
    }

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }

    public function sync(SyncServicesRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        $changedQuery = Service::query()
            ->forBusiness($businessId)
            ->changedSince($since)
            ->excludeIds($excludeIds);

        $deletedQuery = Service::query()
            ->select(['services.service_id as id', 'services.deleted_at'])
            ->forBusiness($businessId)
            ->onlyDeleted()
            ->when($since, function ($q) use ($since) {
                $q->where('services.deleted_at', '>=', $since);
            });

        return response()->json([
            'changed' => \App\Http\Resources\ServiceResource::collection($changedQuery->get()),
            'deleted' => $deletedQuery->get(),
            'serverTime' => Carbon::now()->toIso8601String(),
        ]);
    }
}
