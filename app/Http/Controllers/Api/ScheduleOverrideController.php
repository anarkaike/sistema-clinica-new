<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\ScheduleOverride;
use App\Http\Requests\ScheduleOverrideRequest;
 

class ScheduleOverrideController extends ResourceController
{
    protected $model = ScheduleOverride::class;
    protected $request = ScheduleOverrideRequest::class;
}
