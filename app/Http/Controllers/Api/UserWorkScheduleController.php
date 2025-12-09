<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\UserWorkSchedule;
use App\Http\Requests\UserWorkScheduleRequest;
 

class UserWorkScheduleController extends ResourceController
{
    protected $model = UserWorkSchedule::class;
    protected $request = UserWorkScheduleRequest::class;

    public function __construct()
    {
        $this->authorizeResource(UserWorkSchedule::class, 'user_work_schedule');
    }
}
