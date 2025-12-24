<?php

namespace App\Http\Requests;

class SyncRolesRequest extends BaseSyncRequest
{
    protected bool $requireBusinessExists = false; // Roles são globais
}
