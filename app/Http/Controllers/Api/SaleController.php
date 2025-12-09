<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\Sale;
use App\Http\Requests\SaleRequest;
 

class SaleController extends ResourceController
{
    protected $model = Sale::class;
    protected $request = SaleRequest::class;

    public function __construct()
    {
        $this->authorizeResource(Sale::class, 'sale');
    }
}
