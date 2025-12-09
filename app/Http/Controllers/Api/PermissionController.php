<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\Permission;
use App\Http\Requests\PermissionRequest;
 

class PermissionController extends ResourceController
{
    protected $model = Permission::class;
    protected $request = PermissionRequest::class;
    protected function businessFilterEnabled(): bool { return false; }
}
