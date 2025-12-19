<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\NotificationSettingRequest;
use App\Models\NotificationSetting;

class NotificationSettingController extends ResourceController
{
    
    protected $model = NotificationSetting::class;

    protected $request = NotificationSettingRequest::class;

    public function __construct()
    {
        parent::__construct();
        // $this->authorizeResource(NotificationSetting::class, 'notification_setting');
    }

    public function searchableBy(): array
    {
        return [];
    }

    public function filterableBy(): array
    {
        return ['notification_setting_id', 'business_id', 'business_unit_id', 'user_id', 'created_at', 'updated_at'];
    }
}
