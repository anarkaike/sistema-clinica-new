<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\RolePermissionRequest;
use App\Models\RolePermission;

class RolePermissionController extends ResourceController
{
    protected $model = RolePermission::class;

    protected $request = RolePermissionRequest::class;
}
