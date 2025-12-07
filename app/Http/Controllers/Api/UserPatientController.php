<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\UserPatient;
use App\Http\Requests\UserPatientRequest;

class UserPatientController extends Controller
{
    protected $model = UserPatient::class;
    protected $request = UserPatientRequest::class;
}