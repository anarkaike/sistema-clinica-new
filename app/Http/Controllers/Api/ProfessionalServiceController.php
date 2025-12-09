<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\ProfessionalService;
use App\Http\Requests\ProfessionalServiceRequest;
 

class ProfessionalServiceController extends ResourceController
{
    protected $model = ProfessionalService::class;
    protected $request = ProfessionalServiceRequest::class;
}
