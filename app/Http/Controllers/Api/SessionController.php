<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\SessionRequest;
use App\Models\Session;

class SessionController extends ResourceController
{
    protected $model = Session::class;

    protected $request = SessionRequest::class;
}
