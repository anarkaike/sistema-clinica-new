<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\BusinessUnit;
use App\Http\Requests\BusinessUnitRequest;
 

class BusinessUnitController extends ResourceController
{
    protected $model = BusinessUnit::class;
    protected $request = BusinessUnitRequest::class;

    public function __construct()
    {
        $this->authorizeResource(BusinessUnit::class, 'business_unit');
    }
}
