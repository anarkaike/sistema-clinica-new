<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\Sale;
use App\Http\Requests\SaleRequest;

class SaleController extends Controller
{
    protected $model = Sale::class;
    protected $request = SaleRequest::class;
}