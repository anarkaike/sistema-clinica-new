<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class ProfessionalServiceCollection extends ResourceCollection
{
    public $collects = ProfessionalServiceResource::class;
}
