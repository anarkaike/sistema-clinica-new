<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\JobBatch;

class JobBatchController extends Controller
{
    protected $model = JobBatch::class;
}