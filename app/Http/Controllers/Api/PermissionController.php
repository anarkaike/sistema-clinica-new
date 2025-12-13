<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\PermissionRequest;
use App\Models\Permission;

class PermissionController extends ResourceController
{
    protected $model = Permission::class;

    protected $request = PermissionRequest::class;

    protected function businessFilterEnabled(): bool
    {
        return false;
    }
}
