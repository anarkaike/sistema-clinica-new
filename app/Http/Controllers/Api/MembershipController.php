<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\MembershipRequest;
use App\Models\Membership;
use App\Repositories\Contracts\MembershipRepositoryInterface;

class MembershipController extends ResourceController
{
    public function __construct(
        protected MembershipRepositoryInterface $repository
    ) {
        parent::__construct();
    }

    protected $model = Membership::class;

    protected $request = MembershipRequest::class;
}
