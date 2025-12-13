<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\BusinessUnitHourRequest;
use App\Models\BusinessUnitHour;

class BusinessUnitHourController extends ResourceController
{
    protected $model = BusinessUnitHour::class;

    protected $request = BusinessUnitHourRequest::class;
}
