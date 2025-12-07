<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\Migration;
use App\Http\Requests\MigrationRequest;

class MigrationController extends Controller
{
    protected $model = Migration::class;
    protected $request = MigrationRequest::class;
}