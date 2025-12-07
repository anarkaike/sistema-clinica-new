<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class PlanModuleRequest extends Request
{
    public function commonRules(): array
    {
        return ['module_id' => 'integer', 'created_by' => 'integer'];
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