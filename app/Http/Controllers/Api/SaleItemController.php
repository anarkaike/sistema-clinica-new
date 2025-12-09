<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\SaleItem;
use App\Http\Requests\SaleItemRequest;
 

class SaleItemController extends ResourceController
{
    protected $model = SaleItem::class;
    protected $request = SaleItemRequest::class;

    public function __construct()
    {
        $this->authorizeResource(SaleItem::class, 'sale_item');
    }
}
