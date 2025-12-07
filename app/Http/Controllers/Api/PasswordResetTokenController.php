<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\PasswordResetToken;
use App\Http\Requests\PasswordResetTokenRequest;

class PasswordResetTokenController extends Controller
{
    protected $model = PasswordResetToken::class;
    protected $request = PasswordResetTokenRequest::class;
}