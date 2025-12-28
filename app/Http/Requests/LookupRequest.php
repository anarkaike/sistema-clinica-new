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
        $type = $this->input('type');

        $valueRules = [
            'required',
            'string',
            'max:100',
        ];

        if ($type) {
            $valueRules[] = Rule::unique('lookups')->where(fn ($query) => $query->where('type', $type));
        }
        return [
            'type' => 'required|string|max:100',
            'value' => $valueRules,
        ];
    }

    public function updateRules(): array
    {
        $lookupId = $this->route('lookup');
        $type = $this->input('type');

        $valueRules = [
            'required',
            'string',
            'max:100',
        ];

        if ($type) {
            $valueRules[] = Rule::unique('lookups')
                ->where(fn ($query) => $query->where('type', $type))
                ->ignore($lookupId, 'lookup_id');
        }
        return [
            'type' => 'required|string|max:100',
            'value' => $valueRules,
        ];
    }
}
