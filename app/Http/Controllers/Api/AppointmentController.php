<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\AppointmentRequest;
use App\Models\Appointment;
use App\Repositories\Contracts\AppointmentRepositoryInterface;

class AppointmentController extends ResourceController
{
    public function __construct(
        protected AppointmentRepositoryInterface $repository
    ) {
        parent::__construct();
        $this->authorizeResource(Appointment::class, 'appointment');
    }

    protected $model = Appointment::class;

    protected $request = AppointmentRequest::class;
}
