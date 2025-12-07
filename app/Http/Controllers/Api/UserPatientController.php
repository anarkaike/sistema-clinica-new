<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\UserPatient;

class UserPatientController extends Controller
{
    protected $model = UserPatient::class;
}