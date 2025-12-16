<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Resources\BusinessUnitResource;
use App\Http\Requests\BusinessUnitRequest;
use App\Models\BusinessUnit;
use App\Support\SyncValidator;
use Illuminate\Support\Carbon;

class BusinessUnitController extends ResourceController
{
    use SyncableController;

    protected $model = BusinessUnit::class;

    protected $request = BusinessUnitRequest::class;

    public function __construct()
    {
        $this->authorizeResource(BusinessUnit::class, 'business_unit');
    }

    public function searchableBy(): array
    {
        return ['name', 'email', 'phone', 'address'];
    }

    public function filterableBy(): array
    {
        return ['business_unit_id', 'business_id', 'name', 'created_at', 'updated_at'];
    }

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }

    public function sync(\Illuminate\Http\Request $request)
    {
        $validated = SyncValidator::validate($request, true);
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        return $this->performSync(
            BusinessUnit::class,
            $businessId,
            $since,
            $excludeIds,
            ['business_units.business_unit_id as id', 'business_units.deleted_at'],
            BusinessUnitResource::class
        );
    }
}
