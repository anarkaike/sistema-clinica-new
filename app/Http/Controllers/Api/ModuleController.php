<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\ModuleRequest;
use App\Models\Module;

class ModuleController extends ResourceController
{
    protected $model = Module::class;

    protected $request = ModuleRequest::class;

    protected function businessFilterEnabled(): bool
    {
        return false;
    }
}
