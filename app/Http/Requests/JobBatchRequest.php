<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class JobBatchRequest extends Request
{
    public function commonRules(): array
    {
        return ['name' => '', 'total_jobs' => 'integer', 'pending_jobs' => 'integer', 'failed_jobs' => 'integer', 'failed_job_ids' => '', 'options' => '', 'cancelled_at' => 'integer', 'finished_at' => 'integer'];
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