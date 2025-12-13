<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class CacheCollection extends ResourceCollection
{
    public $collects = CacheResource::class;
}
