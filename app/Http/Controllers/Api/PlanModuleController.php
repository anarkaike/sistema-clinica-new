<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\PlanModule;
use App\Http\Requests\PlanModuleRequest;

class PlanModuleController extends Controller
{
    protected $model = PlanModule::class;
    protected $request = PlanModuleRequest::class;
}