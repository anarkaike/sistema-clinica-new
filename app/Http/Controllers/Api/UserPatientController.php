<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\UserPatient;
use App\Http\Requests\UserPatientRequest;
 

class UserPatientController extends ResourceController
{
    protected $model = UserPatient::class;
    protected $request = UserPatientRequest::class;
}
