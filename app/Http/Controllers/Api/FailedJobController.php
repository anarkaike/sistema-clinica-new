<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\FailedJob;

class FailedJobController extends Controller
{
    protected $model = FailedJob::class;
}