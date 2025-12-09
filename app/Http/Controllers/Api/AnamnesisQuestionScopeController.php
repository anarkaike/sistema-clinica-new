<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\AnamnesisQuestionScope;
use App\Http\Requests\AnamnesisQuestionScopeRequest;
 

class AnamnesisQuestionScopeController extends ResourceController
{
    protected $model = AnamnesisQuestionScope::class;
    protected $request = AnamnesisQuestionScopeRequest::class;
}
