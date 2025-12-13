<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class CacheLockCollection extends ResourceCollection
{
    public $collects = CacheLockResource::class;
}
