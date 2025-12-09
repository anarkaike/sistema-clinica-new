<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\JobBatch;
use App\Http\Requests\JobBatchRequest;
 

class JobBatchController extends ResourceController
{
    protected $model = JobBatch::class;
    protected $request = JobBatchRequest::class;
    protected function businessFilterEnabled(): bool { return false; }
}
