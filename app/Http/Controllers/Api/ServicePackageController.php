<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\ServicePackage;
use App\Http\Requests\ServicePackageRequest;
 

class ServicePackageController extends ResourceController
{
    protected $model = ServicePackage::class;
    protected $request = ServicePackageRequest::class;
}
