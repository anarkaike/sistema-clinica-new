<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\CacheLock;
use App\Http\Requests\CacheLockRequest;

class CacheLockController extends Controller
{
    protected $model = CacheLock::class;
    protected $request = CacheLockRequest::class;
}