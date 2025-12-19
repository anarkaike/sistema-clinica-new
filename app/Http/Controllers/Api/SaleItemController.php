<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\SaleItemRequest;
use App\Models\SaleItem;

class SaleItemController extends ResourceController
{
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
}
