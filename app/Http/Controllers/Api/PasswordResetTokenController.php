<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\PasswordResetToken;
use App\Http\Requests\PasswordResetTokenRequest;
 

class PasswordResetTokenController extends ResourceController
{
    protected $model = PasswordResetToken::class;
    protected $request = PasswordResetTokenRequest::class;
    protected function businessFilterEnabled(): bool { return false; }
}
