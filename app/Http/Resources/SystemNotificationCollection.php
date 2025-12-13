<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class SystemNotificationCollection extends ResourceCollection
{
    public $collects = SystemNotificationResource::class;
}
