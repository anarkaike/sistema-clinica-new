<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\AnamnesisQuestionScopeRequest;
use App\Models\AnamnesisQuestionScope;

class AnamnesisQuestionScopeController extends ResourceController
{
    protected $model = AnamnesisQuestionScope::class;

    protected $request = AnamnesisQuestionScopeRequest::class;
}
