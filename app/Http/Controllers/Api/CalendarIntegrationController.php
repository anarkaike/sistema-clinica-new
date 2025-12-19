<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\CalendarIntegrationRequest;
use App\Models\CalendarIntegration;

class CalendarIntegrationController extends ResourceController
{
    protected $model = CalendarIntegration::class;

    protected $request = CalendarIntegrationRequest::class;

    public function __construct()
    {
        parent::__construct();
        $this->authorizeResource(CalendarIntegration::class, 'calendar_integration');
    }
}
