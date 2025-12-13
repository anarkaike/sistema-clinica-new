<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\PlanRequest;
use App\Models\Plan;

class PlanController extends ResourceController
{
    protected $model = Plan::class;

    protected $request = PlanRequest::class;

    protected function businessFilterEnabled(): bool
    {
        return false;
    }
}
