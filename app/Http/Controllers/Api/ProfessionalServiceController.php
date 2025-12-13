<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\ProfessionalServiceRequest;
use App\Models\ProfessionalService;

class ProfessionalServiceController extends ResourceController
{
    protected $model = ProfessionalService::class;

    protected $request = ProfessionalServiceRequest::class;
}
