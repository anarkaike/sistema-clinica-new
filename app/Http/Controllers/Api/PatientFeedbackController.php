<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\PatientFeedbackRequest;
use App\Models\PatientFeedback;

class PatientFeedbackController extends ResourceController
{
    protected $model = PatientFeedback::class;

    protected $request = PatientFeedbackRequest::class;

    public function __construct()
    {
        parent::__construct();
        $this->authorizeResource(PatientFeedback::class, 'patient_feedback');
    }
}
