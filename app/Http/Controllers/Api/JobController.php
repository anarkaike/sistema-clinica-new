<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\Job;
use App\Http\Requests\JobRequest;

class JobController extends Controller
{
    protected $model = Job::class;
    protected $request = JobRequest::class;
}