<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\Role;
use App\Http\Requests\RoleRequest;
 

class RoleController extends ResourceController
{
    protected $model = Role::class;
    protected $request = RoleRequest::class;
    protected function businessFilterEnabled(): bool { return false; }
}
