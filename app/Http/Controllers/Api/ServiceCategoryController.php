<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\ServiceCategory;
use App\Http\Requests\ServiceCategoryRequest;
 

class ServiceCategoryController extends ResourceController
{
    protected $model = ServiceCategory::class;
    protected $request = ServiceCategoryRequest::class;

    public function __construct()
    {
        $this->authorizeResource(ServiceCategory::class, 'service_category');
    }
}
