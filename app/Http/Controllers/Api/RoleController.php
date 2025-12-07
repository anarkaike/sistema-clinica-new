<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\Role;
use App\Http\Requests\RoleRequest;

class RoleController extends Controller
{
    protected $model = Role::class;
    protected $request = RoleRequest::class;
}