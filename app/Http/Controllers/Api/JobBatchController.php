<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\JobBatch;
use App\Http\Requests\JobBatchRequest;

class JobBatchController extends Controller
{
    protected $model = JobBatch::class;
    protected $request = JobBatchRequest::class;
}