<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\BusinessUnitHour;
use App\Http\Requests\BusinessUnitHourRequest;

class BusinessUnitHourController extends Controller
{
    protected $model = BusinessUnitHour::class;
    protected $request = BusinessUnitHourRequest::class;
}