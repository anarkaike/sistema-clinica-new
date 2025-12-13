<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\PlanModuleRequest;
use App\Models\PlanModule;

class PlanModuleController extends ResourceController
{
    protected $model = PlanModule::class;

    protected $request = PlanModuleRequest::class;

    protected function businessFilterEnabled(): bool
    {
        return false;
    }
}
