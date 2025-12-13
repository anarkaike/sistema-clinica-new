<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class UserProfessionalCollection extends ResourceCollection
{
    public $collects = UserProfessionalResource::class;
}
