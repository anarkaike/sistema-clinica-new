<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class LookupRequest extends Request
{
    public function commonRules(): array
    {
        return ['type' => 'required|string|max:100', 'value' => 'required|string|max:100', 'label' => 'required|string|max:255', 'display_order' => 'required|integer', 'is_active' => 'required|boolean', 'metadata' => '', 'color_hex' => 'string|max:9'];
    }

    public function storeRules(): array
    {
        return ['type' => 'required|string|max:100|unique:lookups,type', 'value' => 'required|string|max:100|unique:lookups,value'];
    }

    public function updateRules(): array
    {
        $lookupId = $this->route('lookup');

        return [
            'type' => [Rule::unique('lookups', 'type')->ignore($lookupId, 'lookup_id')],
            'value' => [Rule::unique('lookups', 'value')->ignore($lookupId, 'lookup_id')],
        ];
    }
}
