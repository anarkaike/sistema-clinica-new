<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\RolePermission;
use App\Http\Requests\RolePermissionRequest;
 

class RolePermissionController extends ResourceController
{
    protected $model = RolePermission::class;
    protected $request = RolePermissionRequest::class;
}
