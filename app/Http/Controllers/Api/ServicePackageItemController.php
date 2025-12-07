<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\ServicePackageItem;
use App\Http\Requests\ServicePackageItemRequest;

class ServicePackageItemController extends Controller
{
    protected $model = ServicePackageItem::class;
    protected $request = ServicePackageItemRequest::class;
}