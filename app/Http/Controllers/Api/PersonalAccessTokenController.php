<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\PersonalAccessToken;
use App\Http\Requests\PersonalAccessTokenRequest;

class PersonalAccessTokenController extends Controller
{
    protected $model = PersonalAccessToken::class;
    protected $request = PersonalAccessTokenRequest::class;
}