<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\LookupRequest;
use App\Models\Lookup;

class LookupController extends ResourceController
{
    protected $model = Lookup::class;

    protected $request = LookupRequest::class;

    protected function businessFilterEnabled(): bool
    {
        return false;
    }
}
