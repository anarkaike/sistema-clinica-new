<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\CalendarIntegration;
use App\Http\Requests\CalendarIntegrationRequest;
 

class CalendarIntegrationController extends ResourceController
{
    protected $model = CalendarIntegration::class;
    protected $request = CalendarIntegrationRequest::class;

    public function __construct()
    {
        $this->authorizeResource(CalendarIntegration::class, 'calendar_integration');
    }
}
