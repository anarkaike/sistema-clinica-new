<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\JobRequest;
use App\Models\Job;

class JobController extends ResourceController
{
    protected $model = Job::class;

    protected $request = JobRequest::class;

    protected function businessFilterEnabled(): bool
    {
        return false;
    }
}
