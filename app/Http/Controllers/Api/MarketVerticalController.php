<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\MarketVertical;
use App\Http\Requests\MarketVerticalRequest;

class MarketVerticalController extends Controller
{
    protected $model = MarketVertical::class;
    protected $request = MarketVerticalRequest::class;
}