<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class ServiceCategoryCollection extends ResourceCollection
{
    public $collects = ServiceCategoryResource::class;
}
