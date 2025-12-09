<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\Session;
use App\Http\Requests\SessionRequest;
 

class SessionController extends ResourceController
{
    protected $model = Session::class;
    protected $request = SessionRequest::class;
}
