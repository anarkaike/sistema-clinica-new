<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\Business;
use App\Http\Requests\BusinessRequest;
 

class BusinessController extends ResourceController
{
    protected $model = Business::class;
    protected $request = BusinessRequest::class;
}
