<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\JobBatchRequest;
use App\Models\JobBatch;

class JobBatchController extends ResourceController
{
    protected $model = JobBatch::class;

    protected $request = JobBatchRequest::class;

    protected function businessFilterEnabled(): bool
    {
        return false;
    }
}
