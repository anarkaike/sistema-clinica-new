<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\MembershipRequest;
use App\Models\Membership;

class MembershipController extends ResourceController
{
    protected $model = Membership::class;

    protected $request = MembershipRequest::class;
}
