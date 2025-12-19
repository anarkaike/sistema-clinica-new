<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\AppointmentIntegrationRequest;
use App\Models\AppointmentIntegration;

class AppointmentIntegrationController extends ResourceController
{
    protected $model = AppointmentIntegration::class;

    protected $request = AppointmentIntegrationRequest::class;

    public function __construct()
    {
        parent::__construct();
        $this->authorizeResource(AppointmentIntegration::class, 'appointment_integration');
    }
}
