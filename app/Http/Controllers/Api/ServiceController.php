<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\ServiceRequest;
use App\Models\Service;
use App\Services\ServiceService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;

class ServiceController extends ResourceController
{
    use SyncableController;

    protected $model = Service::class;

    protected $request = ServiceRequest::class;

    public function __construct(
        protected ServiceService $serviceService
    ) {
        parent::__construct();
    }

    public function searchableBy(): array
    {
        return ['name', 'description'];
    }

    protected function buildFetchQueryBase(\Orion\Http\Requests\Request $request, array $requestedRelations): Builder
    {
        $query = parent::buildFetchQueryBase($request, $requestedRelations);
        $term = $request->get('search');

        return $query->search($term);
    }

    public function filterableBy(): array
    {
        return ['service_id', 'name', 'description', 'created_at', 'updated_at', 'business_id', 'is_active'];
    }


    
    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }

    public function sync(\Illuminate\Http\Request $request)
    {
        $validated = $request->validate([
            'business_id' => 'required|integer|exists:businesses,business_id',
            'updated_since' => 'nullable|date',
            'exclude_ids' => 'nullable|array',
            'exclude_ids.*' => 'integer',
        ]);
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        return $this->performSync(Service::class, $businessId, $since, $excludeIds, ['services.service_id as id', 'services.deleted_at'], \App\Http\Resources\ServiceResource::class);
    }
}
