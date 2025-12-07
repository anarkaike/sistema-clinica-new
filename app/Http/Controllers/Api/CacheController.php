<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\Cache;

class CacheController extends Controller
{
    protected $model = Cache::class;
}