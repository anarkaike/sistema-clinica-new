<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\PasswordResetToken;

class PasswordResetTokenController extends Controller
{
    protected $model = PasswordResetToken::class;
}