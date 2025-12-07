<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\Lookup;
use App\Http\Requests\LookupRequest;

class LookupController extends Controller
{
    protected $model = Lookup::class;
    protected $request = LookupRequest::class;
}