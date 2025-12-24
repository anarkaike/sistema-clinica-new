<?php

namespace App\Http\Requests;

class SyncPatientsRequest extends BaseSyncRequest
{
    protected bool $requireBusinessExists = false; // Patients via users.memberships
}
