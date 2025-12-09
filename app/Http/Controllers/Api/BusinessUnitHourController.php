<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\BusinessUnitHour;
use App\Http\Requests\BusinessUnitHourRequest;
 

class BusinessUnitHourController extends ResourceController
{
    protected $model = BusinessUnitHour::class;
    protected $request = BusinessUnitHourRequest::class;
}
