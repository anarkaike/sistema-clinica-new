<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class UserWorkScheduleCollection extends ResourceCollection
{
    public $collects = UserWorkScheduleResource::class;
}
