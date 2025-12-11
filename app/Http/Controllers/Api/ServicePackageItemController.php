<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\ServicePackageItem;
use App\Http\Requests\ServicePackageItemRequest;
use App\Support\SyncValidator;
use App\Http\Controllers\Concerns\SyncableController;
use Illuminate\Support\Carbon;
 

class ServicePackageItemController extends ResourceController
{
    use SyncableController;
    protected $model = ServicePackageItem::class;
    protected $request = ServicePackageItemRequest::class;

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }

    public function searchableBy(): array
    {
        return [];
    }

    public function filterableBy(): array
    {
        return ['service_package_item_id','service_package_id','service_id','created_at','updated_at'];
    }

    public function sync(\Illuminate\Http\Request $request)
    {
        $validated = SyncValidator::validate($request, true);
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];
        return $this->performSync(ServicePackageItem::class, $businessId, $since, $excludeIds, ['service_package_items.service_package_item_id as id', 'service_package_items.deleted_at'], \App\Http\Resources\ServicePackageItemResource::class);
    }
}
