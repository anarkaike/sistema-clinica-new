<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class PlanModuleCollection extends ResourceCollection
{
    public $collects = PlanModuleResource::class;
}
