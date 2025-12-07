<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\AnamnesisQuestionScope;
use App\Http\Requests\AnamnesisQuestionScopeRequest;

class AnamnesisQuestionScopeController extends Controller
{
    protected $model = AnamnesisQuestionScope::class;
    protected $request = AnamnesisQuestionScopeRequest::class;
}