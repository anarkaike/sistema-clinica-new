<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\PersonalAccessTokenRequest;
use App\Models\PersonalAccessToken;

class PersonalAccessTokenController extends ResourceController
{
    protected $model = PersonalAccessToken::class;

    protected $request = PersonalAccessTokenRequest::class;

    protected function businessFilterEnabled(): bool
    {
        return false;
    }
}
