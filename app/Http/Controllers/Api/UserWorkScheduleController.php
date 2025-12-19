<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\UserWorkScheduleRequest;
use App\Models\UserWorkSchedule;

class UserWorkScheduleController extends ResourceController
{
    protected $model = UserWorkSchedule::class;

    protected $request = UserWorkScheduleRequest::class;

    public function __construct()
    {
        parent::__construct();
        $this->authorizeResource(UserWorkSchedule::class, 'user_work_schedule');
    }
}
