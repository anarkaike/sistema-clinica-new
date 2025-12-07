<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\ServiceCategory;
use App\Http\Requests\ServiceCategoryRequest;

class ServiceCategoryController extends Controller
{
    protected $model = ServiceCategory::class;
    protected $request = ServiceCategoryRequest::class;
}