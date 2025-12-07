<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\AnamnesisQuestion;
use App\Http\Requests\AnamnesisQuestionRequest;

class AnamnesisQuestionController extends Controller
{
    protected $model = AnamnesisQuestion::class;
    protected $request = AnamnesisQuestionRequest::class;
}