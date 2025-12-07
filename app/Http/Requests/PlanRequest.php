<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class PlanRequest extends Request
{
    public function commonRules(): array
    {
        return ['name' => '', 'description' => '', 'price' => 'numeric', 'billing_cycle' => '', 'is_active' => 'boolean', 'created_by' => 'integer', 'updated_by' => 'integer'];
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