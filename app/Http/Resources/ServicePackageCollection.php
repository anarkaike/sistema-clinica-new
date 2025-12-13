<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class ServicePackageCollection extends ResourceCollection
{
    public $collects = ServicePackageResource::class;
}
