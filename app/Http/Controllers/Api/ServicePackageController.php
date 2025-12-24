<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\ServicePackageRequest;
use App\Http\Requests\SyncServicePackagesRequest;
use App\Models\ServicePackage;
use Illuminate\Support\Carbon;

class ServicePackageController extends ResourceController
{
    use SyncableController;

    protected $model = ServicePackage::class;

    protected $request = ServicePackageRequest::class;

    public function sync(SyncServicePackagesRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        return $this->performSync(ServicePackage::class, $businessId, $since, $excludeIds, ['service_packages.service_package_id as id', 'service_packages.deleted_at'], \App\Http\Resources\ServicePackageResource::class);
    }
}
