<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class FailedJobCollection extends ResourceCollection
{
    public $collects = FailedJobResource::class;
}
