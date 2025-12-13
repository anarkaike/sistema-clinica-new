<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\MigrationRequest;
use App\Models\Migration;
use Orion\Http\Controllers\Controller;

class MigrationController extends Controller
{
    protected $model = Migration::class;

    protected $request = MigrationRequest::class;
}
