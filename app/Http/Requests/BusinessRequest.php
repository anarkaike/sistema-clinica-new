<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class BusinessRequest extends Request
{
    public function commonRules(): array
    {
        return ['market_vertical_id' => 'integer', 'name' => '', 'plan_id' => 'integer', 'domain' => '', 'slug' => '', 'colors' => '', 'images' => '', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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