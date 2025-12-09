<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\AppointmentIntegration;
use App\Http\Requests\AppointmentIntegrationRequest;
 

class AppointmentIntegrationController extends ResourceController
{
    protected $model = AppointmentIntegration::class;
    protected $request = AppointmentIntegrationRequest::class;

    public function __construct()
    {
        $this->authorizeResource(AppointmentIntegration::class, 'appointment_integration');
    }
}
