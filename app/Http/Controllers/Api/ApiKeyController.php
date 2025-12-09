<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\ApiKey;
use App\Http\Requests\ApiKeyRequest;
 

class ApiKeyController extends ResourceController
{
    protected $model = ApiKey::class;
    protected $request = ApiKeyRequest::class;

    public function __construct()
    {
        $this->authorizeResource(ApiKey::class, 'api_key');
    }
}
