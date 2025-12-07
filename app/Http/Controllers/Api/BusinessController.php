<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\Business;
use App\Http\Requests\BusinessRequest;

class BusinessController extends Controller
{
    protected $model = Business::class;
    protected $request = BusinessRequest::class;
}