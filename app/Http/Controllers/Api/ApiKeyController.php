<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\ApiKey;

class ApiKeyController extends Controller
{
    protected $model = ApiKey::class;
}