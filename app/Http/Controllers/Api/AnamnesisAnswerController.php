<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\AnamnesisAnswer;
use App\Http\Requests\AnamnesisAnswerRequest;
 

class AnamnesisAnswerController extends ResourceController
{
    protected $model = AnamnesisAnswer::class;
    protected $request = AnamnesisAnswerRequest::class;
}
