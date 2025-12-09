<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\Plan;
use App\Http\Requests\PlanRequest;
 

class PlanController extends ResourceController
{
    protected $model = Plan::class;
    protected $request = PlanRequest::class;
    protected function businessFilterEnabled(): bool { return false; }
}
