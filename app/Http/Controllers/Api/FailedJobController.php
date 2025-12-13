<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\FailedJobRequest;
use App\Models\FailedJob;

class FailedJobController extends ResourceController
{
    protected $model = FailedJob::class;

    protected $request = FailedJobRequest::class;

    protected function businessFilterEnabled(): bool
    {
        return false;
    }
}
