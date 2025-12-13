<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class ScheduleOverrideCollection extends ResourceCollection
{
    public $collects = ScheduleOverrideResource::class;
}
