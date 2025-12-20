<?php

namespace App\Http\Controllers;

use App\Services\PatientService;
use Inertia\Inertia;

class PatientsController
{
    public function __construct(
        protected PatientService $patientService
    ) {
    }

    public function index()
    {
        $patients = $this->patientService->getPatientsList();
        $metrics = $this->patientService->getPatientsMetrics();

        return Inertia::render('Pacientes/Index', [
            'patients' => $patients,
            'metrics' => $metrics,
        ]);
    }
}
