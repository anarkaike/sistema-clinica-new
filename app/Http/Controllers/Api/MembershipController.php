<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\Membership;
use App\Http\Requests\MembershipRequest;
 

class MembershipController extends ResourceController
{
    protected $model = Membership::class;
    protected $request = MembershipRequest::class;
}
