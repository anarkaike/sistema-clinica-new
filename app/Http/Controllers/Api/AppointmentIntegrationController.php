<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\AppointmentIntegration;
use App\Http\Requests\AppointmentIntegrationRequest;

class AppointmentIntegrationController extends Controller
{
    protected $model = AppointmentIntegration::class;
    protected $request = AppointmentIntegrationRequest::class;
}