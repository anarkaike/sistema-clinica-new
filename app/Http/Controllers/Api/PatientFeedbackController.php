<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\PatientFeedback;
use App\Http\Requests\PatientFeedbackRequest;

class PatientFeedbackController extends Controller
{
    protected $model = PatientFeedback::class;
    protected $request = PatientFeedbackRequest::class;
}