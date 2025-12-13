<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class NotificationSettingCollection extends ResourceCollection
{
    public $collects = NotificationSettingResource::class;
}
