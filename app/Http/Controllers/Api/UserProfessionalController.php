<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\UserProfessionalRequest;
use App\Models\UserProfessional;

class UserProfessionalController extends ResourceController
{
    protected $model = UserProfessional::class;

    protected $request = UserProfessionalRequest::class;
}
