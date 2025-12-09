<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\UserProfessional;
use App\Http\Requests\UserProfessionalRequest;
 

class UserProfessionalController extends ResourceController
{
    protected $model = UserProfessional::class;
    protected $request = UserProfessionalRequest::class;
}
