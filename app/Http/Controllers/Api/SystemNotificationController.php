<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\SystemNotification;
use App\Http\Requests\SystemNotificationRequest;

class SystemNotificationController extends Controller
{
    protected $model = SystemNotification::class;
    protected $request = SystemNotificationRequest::class;
}