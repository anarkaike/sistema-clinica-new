<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\Membership;
use App\Http\Requests\MembershipRequest;

class MembershipController extends Controller
{
    protected $model = Membership::class;
    protected $request = MembershipRequest::class;
}