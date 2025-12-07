<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\Session;
use App\Http\Requests\SessionRequest;

class SessionController extends Controller
{
    protected $model = Session::class;
    protected $request = SessionRequest::class;
}