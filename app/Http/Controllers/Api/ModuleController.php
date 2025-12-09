<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\Module;
use App\Http\Requests\ModuleRequest;
 

class ModuleController extends ResourceController
{
    protected $model = Module::class;
    protected $request = ModuleRequest::class;
    protected function businessFilterEnabled(): bool { return false; }
}
