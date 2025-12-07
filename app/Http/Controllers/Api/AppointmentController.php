<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\Appointment;

class AppointmentController extends Controller
{
    protected $model = Appointment::class;
}