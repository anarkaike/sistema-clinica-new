<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\ServicePackageItem;
use App\Http\Requests\ServicePackageItemRequest;
 

class ServicePackageItemController extends ResourceController
{
    protected $model = ServicePackageItem::class;
    protected $request = ServicePackageItemRequest::class;
}
