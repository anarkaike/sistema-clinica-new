<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\Cache;
use App\Http\Requests\CacheRequest;

class CacheController extends Controller
{
    protected $model = Cache::class;
    protected $request = CacheRequest::class;
}