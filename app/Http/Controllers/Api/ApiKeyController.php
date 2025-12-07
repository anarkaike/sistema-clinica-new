<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\ApiKey;
use App\Http\Requests\ApiKeyRequest;

class ApiKeyController extends Controller
{
    protected $model = ApiKey::class;
    protected $request = ApiKeyRequest::class;
}