<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\PlanModule;
use App\Http\Requests\PlanModuleRequest;
 

class PlanModuleController extends ResourceController
{
    protected $model = PlanModule::class;
    protected $request = PlanModuleRequest::class;
    protected function businessFilterEnabled(): bool { return false; }
}
