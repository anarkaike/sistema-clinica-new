<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\ServicePackage;
use App\Http\Requests\ServicePackageRequest;

class ServicePackageController extends Controller
{
    protected $model = ServicePackage::class;
    protected $request = ServicePackageRequest::class;
}