<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\UserPatientRequest;
use App\Models\UserPatient;

class UserPatientController extends ResourceController
{
    protected $model = UserPatient::class;

    protected $request = UserPatientRequest::class;
}
