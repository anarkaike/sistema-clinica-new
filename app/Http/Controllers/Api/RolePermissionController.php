<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\RolePermission;
use App\Http\Requests\RolePermissionRequest;

class RolePermissionController extends Controller
{
    protected $model = RolePermission::class;
    protected $request = RolePermissionRequest::class;
}