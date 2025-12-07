<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class LookupRequest extends Request
{
    public function commonRules(): array
    {
        return ['type' => '', 'value' => '', 'label' => '', 'display_order' => 'integer', 'is_active' => 'boolean', 'metadata' => '', 'color_hex' => ''];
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