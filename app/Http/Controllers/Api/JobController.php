<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\Job;

class JobController extends Controller
{
    protected $model = Job::class;
}