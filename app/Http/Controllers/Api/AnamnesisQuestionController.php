<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\AnamnesisQuestion;
use App\Http\Requests\AnamnesisQuestionRequest;
 

class AnamnesisQuestionController extends ResourceController
{
    protected $model = AnamnesisQuestion::class;
    protected $request = AnamnesisQuestionRequest::class;
}
