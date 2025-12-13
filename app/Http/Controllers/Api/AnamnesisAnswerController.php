<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\AnamnesisAnswerRequest;
use App\Models\AnamnesisAnswer;

class AnamnesisAnswerController extends ResourceController
{
    protected $model = AnamnesisAnswer::class;

    protected $request = AnamnesisAnswerRequest::class;
}
