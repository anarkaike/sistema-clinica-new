<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class PersonalAccessTokenCollection extends ResourceCollection
{
    public $collects = PersonalAccessTokenResource::class;
}
