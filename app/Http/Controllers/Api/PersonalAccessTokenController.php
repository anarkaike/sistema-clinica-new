<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\PersonalAccessToken;
use App\Http\Requests\PersonalAccessTokenRequest;
 

class PersonalAccessTokenController extends ResourceController
{
    protected $model = PersonalAccessToken::class;
    protected $request = PersonalAccessTokenRequest::class;
    protected function businessFilterEnabled(): bool { return false; }
}
