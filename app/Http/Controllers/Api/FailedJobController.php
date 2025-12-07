<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\FailedJob;
use App\Http\Requests\FailedJobRequest;

class FailedJobController extends Controller
{
    protected $model = FailedJob::class;
    protected $request = FailedJobRequest::class;
}