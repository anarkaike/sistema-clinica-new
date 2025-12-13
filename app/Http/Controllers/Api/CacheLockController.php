<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\CacheLockRequest;
use App\Models\CacheLock;

class CacheLockController extends ResourceController
{
    protected $model = CacheLock::class;

    protected $request = CacheLockRequest::class;

    protected function businessFilterEnabled(): bool
    {
        return false;
    }
}
