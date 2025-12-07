<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\NotificationSetting;
use App\Http\Requests\NotificationSettingRequest;

class NotificationSettingController extends Controller
{
    protected $model = NotificationSetting::class;
    protected $request = NotificationSettingRequest::class;
}