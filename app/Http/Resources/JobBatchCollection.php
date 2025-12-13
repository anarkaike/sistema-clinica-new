<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class JobBatchCollection extends ResourceCollection
{
    public $collects = JobBatchResource::class;
}
