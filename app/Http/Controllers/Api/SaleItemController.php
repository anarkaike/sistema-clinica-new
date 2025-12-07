<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\SaleItem;
use App\Http\Requests\SaleItemRequest;

class SaleItemController extends Controller
{
    protected $model = SaleItem::class;
    protected $request = SaleItemRequest::class;
}