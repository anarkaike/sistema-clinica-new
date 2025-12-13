<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\MarketVerticalRequest;
use App\Models\MarketVertical;

class MarketVerticalController extends ResourceController
{
    protected $model = MarketVertical::class;

    protected $request = MarketVerticalRequest::class;

    protected function businessFilterEnabled(): bool
    {
        return false;
    }
}
