<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class BusinessUnitCollection extends ResourceCollection
{
    public $collects = BusinessUnitResource::class;
}
