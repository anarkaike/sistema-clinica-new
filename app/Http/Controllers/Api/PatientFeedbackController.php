<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\PatientFeedback;

class PatientFeedbackController extends Controller
{
    protected $model = PatientFeedback::class;
}