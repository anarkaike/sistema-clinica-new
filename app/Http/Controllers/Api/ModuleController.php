<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\Module;
use App\Http\Requests\ModuleRequest;

class ModuleController extends Controller
{
    protected $model = Module::class;
    protected $request = ModuleRequest::class;
}