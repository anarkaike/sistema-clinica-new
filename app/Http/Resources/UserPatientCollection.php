<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class UserPatientCollection extends ResourceCollection
{
    public $collects = UserPatientResource::class;
}
