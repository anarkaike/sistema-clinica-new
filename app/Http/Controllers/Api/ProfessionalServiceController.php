<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\ProfessionalService;
use App\Http\Requests\ProfessionalServiceRequest;

class ProfessionalServiceController extends Controller
{
    protected $model = ProfessionalService::class;
    protected $request = ProfessionalServiceRequest::class;
}