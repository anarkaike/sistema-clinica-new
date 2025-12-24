<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\SaleItemRequest;
use App\Http\Requests\SyncSaleItemsRequest;
use App\Models\SaleItem;
use Illuminate\Support\Carbon;

class SaleItemController extends ResourceController
{
    use SyncableController;

    protected $model = SaleItem::class;

    protected $request = SaleItemRequest::class;

    public function __construct()
    {
        parent::__construct();
        $this->authorizeResource(SaleItem::class, 'sale_item');
    }

    public function searchableBy(): array
    {
        return [];
    }

    public function filterableBy(): array
    {
        return ['sale_item_id', 'business_id', 'business_unit_id', 'sale_id', 'service_id', 'created_at', 'updated_at'];
    }

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }

    public function sync(SyncSaleItemsRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        return $this->performSync(SaleItem::class, $businessId, $since, $excludeIds, ['sale_items.sale_item_id as id', 'sale_items.deleted_at'], \App\Http\Resources\SaleItemResource::class);
    }
}
