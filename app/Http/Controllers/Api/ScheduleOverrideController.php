<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\ScheduleOverride;
use App\Http\Requests\ScheduleOverrideRequest;

class ScheduleOverrideController extends Controller
{
    protected $model = ScheduleOverride::class;
    protected $request = ScheduleOverrideRequest::class;
}