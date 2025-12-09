<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\PatientFeedback;
use App\Http\Requests\PatientFeedbackRequest;
 

class PatientFeedbackController extends ResourceController
{
    protected $model = PatientFeedback::class;
    protected $request = PatientFeedbackRequest::class;

    public function __construct()
    {
        $this->authorizeResource(PatientFeedback::class, 'patient_feedback');
    }
}
