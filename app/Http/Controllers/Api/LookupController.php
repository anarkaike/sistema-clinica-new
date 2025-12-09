<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\Lookup;
use App\Http\Requests\LookupRequest;
 

class LookupController extends ResourceController
{
    protected $model = Lookup::class;
    protected $request = LookupRequest::class;
    protected function businessFilterEnabled(): bool { return false; }
}
