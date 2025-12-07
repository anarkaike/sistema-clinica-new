<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\Membership;

class MembershipController extends Controller
{
    protected $model = Membership::class;
}