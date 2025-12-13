<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class MigrationCollection extends ResourceCollection
{
    public $collects = MigrationResource::class;
}
