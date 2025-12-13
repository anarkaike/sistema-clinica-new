<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\BusinessRequest;
use App\Models\Business;

class BusinessController extends ResourceController
{
    protected $model = Business::class;

    protected $request = BusinessRequest::class;
}
