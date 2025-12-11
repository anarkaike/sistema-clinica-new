<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\ServiceCategory;
use App\Http\Requests\ServiceCategoryRequest;
use App\Http\Requests\SyncServiceCategoriesRequest;
use Illuminate\Support\Carbon;
use App\Http\Controllers\Concerns\SyncableController;
 

class ServiceCategoryController extends ResourceController
{
    use SyncableController;
    protected $model = ServiceCategory::class;
    protected $request = ServiceCategoryRequest::class;

    public function __construct()
    {
        $this->authorizeResource(ServiceCategory::class, 'service_category');
    }

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }

    public function searchableBy(): array
    {
        return ['name'];
    }

    public function filterableBy(): array
    {
        return ['service_categorie_id','business_id','business_unit_id','market_vertical_id','is_active','created_at','updated_at'];
    }

    public function sync(SyncServiceCategoriesRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];
        return $this->performSync(ServiceCategory::class, $businessId, $since, $excludeIds, ['service_categories.service_categorie_id as id', 'service_categories.deleted_at'], \App\Http\Resources\ServiceCategoryResource::class);
    }
}
