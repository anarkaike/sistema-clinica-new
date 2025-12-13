<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class RolePermissionCollection extends ResourceCollection
{
    public $collects = RolePermissionResource::class;
}
