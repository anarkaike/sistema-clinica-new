<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\Job;
use App\Http\Requests\JobRequest;
 

class JobController extends ResourceController
{
    protected $model = Job::class;
    protected $request = JobRequest::class;
    protected function businessFilterEnabled(): bool { return false; }
}
