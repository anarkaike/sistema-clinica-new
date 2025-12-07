<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\CacheLock;

class CacheLockController extends Controller
{
    protected $model = CacheLock::class;
}