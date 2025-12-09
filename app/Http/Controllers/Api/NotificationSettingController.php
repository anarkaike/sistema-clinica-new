<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\NotificationSetting;
use App\Http\Requests\NotificationSettingRequest;
 

class NotificationSettingController extends ResourceController
{
    protected $model = NotificationSetting::class;
    protected $request = NotificationSettingRequest::class;

    public function __construct()
    {
        $this->authorizeResource(NotificationSetting::class, 'notification_setting');
    }
}
