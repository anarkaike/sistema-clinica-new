<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\ScheduleOverrideRequest;
use App\Models\ScheduleOverride;

class ScheduleOverrideController extends ResourceController
{
    protected $model = ScheduleOverride::class;

    protected $request = ScheduleOverrideRequest::class;
}
