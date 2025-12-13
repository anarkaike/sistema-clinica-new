<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\CacheRequest;
use App\Models\Cache;

class CacheController extends ResourceController
{
    protected $model = Cache::class;

    protected $request = CacheRequest::class;

    protected function businessFilterEnabled(): bool
    {
        return false;
    }
}
