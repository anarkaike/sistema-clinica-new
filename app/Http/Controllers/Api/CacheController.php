<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\Cache;
use App\Http\Requests\CacheRequest;
 

class CacheController extends ResourceController
{
    protected $model = Cache::class;
    protected $request = CacheRequest::class;
    protected function businessFilterEnabled(): bool { return false; }
}
