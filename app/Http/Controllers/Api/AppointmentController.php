<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\Appointment;
use App\Http\Requests\AppointmentRequest;
 

class AppointmentController extends ResourceController
{
    protected $model = Appointment::class;
    protected $request = AppointmentRequest::class;

    public function __construct()
    {
        $this->authorizeResource(Appointment::class, 'appointment');
    }
}
