<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\CacheLock;
use App\Http\Requests\CacheLockRequest;
 

class CacheLockController extends ResourceController
{
    protected $model = CacheLock::class;
    protected $request = CacheLockRequest::class;
    protected function businessFilterEnabled(): bool { return false; }
}
