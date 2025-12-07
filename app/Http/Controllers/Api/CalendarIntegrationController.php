<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\CalendarIntegration;
use App\Http\Requests\CalendarIntegrationRequest;

class CalendarIntegrationController extends Controller
{
    protected $model = CalendarIntegration::class;
    protected $request = CalendarIntegrationRequest::class;
}