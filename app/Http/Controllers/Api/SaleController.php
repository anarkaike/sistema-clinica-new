<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\SaleRequest;
use App\Http\Requests\SyncSalesRequest;
use App\Models\Sale;
use App\Repositories\Contracts\SaleRepositoryInterface;
use Illuminate\Support\Carbon;

class SaleController extends ResourceController
{
    use SyncableController;

    public function __construct(
        protected SaleRepositoryInterface $repository
    ) {
        parent::__construct();
        $this->authorizeResource(Sale::class, 'sale');
    }

    protected $model = Sale::class;

    protected $request = SaleRequest::class;

    public function searchableBy(): array
    {
        return ['notes'];
    }

    public function filterableBy(): array
    {
        return ['sale_id', 'business_id', 'business_unit_id', 'user_patient_id', 'status_lookup_id', 'created_at', 'updated_at'];
    }

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }

    public function sync(SyncSalesRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        return $this->performSync(Sale::class, $businessId, $since, $excludeIds, ['sales.sale_id as id', 'sales.deleted_at'], \App\Http\Resources\SaleResource::class);
    }
}
