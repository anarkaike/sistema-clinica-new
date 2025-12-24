<?php

namespace App\Http\Requests;

class SyncAnamnesisQuestionsRequest extends BaseSyncRequest
{
    protected bool $requireBusinessExists = false; // AnamnesisQuestion pode ser global
}
