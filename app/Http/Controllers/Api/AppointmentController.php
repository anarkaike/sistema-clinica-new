<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\AppointmentRequest;
use App\Models\Appointment;

class AppointmentController extends ResourceController
{
    protected $model = Appointment::class;

    protected $request = AppointmentRequest::class;

    public function __construct()
    {
        parent::__construct();
        $this->authorizeResource(Appointment::class, 'appointment');
    }
}
