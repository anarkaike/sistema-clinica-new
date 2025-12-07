<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\Permission;

class PermissionController extends Controller
{
    protected $model = Permission::class;
}