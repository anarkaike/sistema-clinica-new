<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\FailedJob;
use App\Http\Requests\FailedJobRequest;
 

class FailedJobController extends ResourceController
{
    protected $model = FailedJob::class;
    protected $request = FailedJobRequest::class;
    protected function businessFilterEnabled(): bool { return false; }
}
