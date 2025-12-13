<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\AnamnesisQuestionRequest;
use App\Models\AnamnesisQuestion;

class AnamnesisQuestionController extends ResourceController
{
    protected $model = AnamnesisQuestion::class;

    protected $request = AnamnesisQuestionRequest::class;
}
