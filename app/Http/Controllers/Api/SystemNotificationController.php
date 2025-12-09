<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\SystemNotification;
use App\Http\Requests\SystemNotificationRequest;
 

class SystemNotificationController extends ResourceController
{
    protected $model = SystemNotification::class;
    protected $request = SystemNotificationRequest::class;
}
