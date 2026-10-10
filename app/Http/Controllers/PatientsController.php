<?php

namespace App\Http\Controllers;

use App\Services\PatientService;
use Illuminate\Http\Request;
use Inertia\Response;

class PatientsController extends Controller
{
    public function __construct(
        private readonly PatientService $patientService
    ) {
    }

    public function index(Request $request): Response
    {
        $patients = $this->patientService->getPatientsList();
        $metrics = $this->patientService->getPatientsMetrics();

        return Inertia::render('Pacientes/Index', [
            'patients' => $patients,
            'metrics' => $metrics,
        ]);
    }
}
