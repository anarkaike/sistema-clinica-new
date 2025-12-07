<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;
use Illuminate\Validation\Rule;

class JobBatchRequest extends Request
{
    public function commonRules(): array
    {
        return ['name' => 'required|string|max:255', 'total_jobs' => 'required|integer', 'pending_jobs' => 'required|integer', 'failed_jobs' => 'required|integer', 'failed_job_ids' => 'required|string', 'options' => 'string', 'cancelled_at' => 'integer', 'finished_at' => 'integer'];
    }

    public function storeRules(): array
    {
        return [];
    }

    public function updateRules(): array
    {
        return [];
    }
}