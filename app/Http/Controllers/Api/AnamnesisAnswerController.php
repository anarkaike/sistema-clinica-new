<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\AnamnesisAnswer;
use App\Http\Requests\AnamnesisAnswerRequest;

class AnamnesisAnswerController extends Controller
{
    protected $model = AnamnesisAnswer::class;
    protected $request = AnamnesisAnswerRequest::class;
}