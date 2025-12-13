<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class ApiKeyCollection extends ResourceCollection
{
    public $collects = ApiKeyResource::class;
}
