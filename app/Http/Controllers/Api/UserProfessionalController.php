<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\UserProfessional;
use App\Http\Requests\UserProfessionalRequest;

class UserProfessionalController extends Controller
{
    protected $model = UserProfessional::class;
    protected $request = UserProfessionalRequest::class;
}