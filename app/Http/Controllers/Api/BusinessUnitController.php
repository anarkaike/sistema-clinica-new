<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\BusinessUnit;
use App\Http\Requests\BusinessUnitRequest;

class BusinessUnitController extends Controller
{
    protected $model = BusinessUnit::class;
    protected $request = BusinessUnitRequest::class;
}