<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\MarketVertical;
use App\Http\Requests\MarketVerticalRequest;
 

class MarketVerticalController extends ResourceController
{
    protected $model = MarketVertical::class;
    protected $request = MarketVerticalRequest::class;
    protected function businessFilterEnabled(): bool { return false; }
}
