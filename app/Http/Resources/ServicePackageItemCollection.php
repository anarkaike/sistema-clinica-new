<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class ServicePackageItemCollection extends ResourceCollection
{
    public $collects = ServicePackageItemResource::class;
}
