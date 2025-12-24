<?php

namespace App\Http\Requests;

class SyncUsersRequest extends BaseSyncRequest
{
    protected bool $requireBusinessExists = false; // Users via memberships
}
