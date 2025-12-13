<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\PasswordResetTokenRequest;
use App\Models\PasswordResetToken;

class PasswordResetTokenController extends ResourceController
{
    protected $model = PasswordResetToken::class;

    protected $request = PasswordResetTokenRequest::class;

    protected function businessFilterEnabled(): bool
    {
        return false;
    }
}
