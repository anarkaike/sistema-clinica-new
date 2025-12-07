<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\UserWorkSchedule;
use App\Http\Requests\UserWorkScheduleRequest;

class UserWorkScheduleController extends Controller
{
    protected $model = UserWorkSchedule::class;
    protected $request = UserWorkScheduleRequest::class;
}