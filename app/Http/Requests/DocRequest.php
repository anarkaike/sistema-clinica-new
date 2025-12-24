<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class DocRequest extends Request
{
    public function commonRules(): array
    {
        return [
            'business_id' => 'nullable|integer|exists:businesses,business_id',
            'business_unit_id' => 'nullable|integer|exists:business_units,business_unit_id',
            'market_vertical_id' => 'nullable|integer|exists:market_verticals,market_vertical_id',
            'owner_id' => 'nullable|integer|exists:users,id',
            'title' => 'required|string|max:255',
            'content' => 'nullable|string',
            'excerpt' => 'nullable|string|max:500',
            'visibility_level' => ['required', 'string', Rule::in(['private', 'unit', 'business', 'public_link'])],
            'public_token' => 'nullable|string|max:255|unique:docs,public_token',
            'is_global' => 'boolean',
            'created_by' => 'nullable|integer',
            'updated_by' => 'nullable|integer',
            'deleted_by' => 'nullable|integer',
        ];
    }

    public function storeRules(): array
    {
        return [];
    }

    public function updateRules(): array
    {
        $docId = $this->route('doc') ?? $this->route('id');

        return [
            'business_id' => 'sometimes|nullable|integer|exists:businesses,business_id',
            'business_unit_id' => 'sometimes|nullable|integer|exists:business_units,business_unit_id',
            'market_vertical_id' => 'sometimes|nullable|integer|exists:market_verticals,market_vertical_id',
            'owner_id' => 'sometimes|nullable|integer|exists:users,id',
            'title' => 'sometimes|string|max:255',
            'content' => 'sometimes|nullable|string',
            'excerpt' => 'sometimes|nullable|string|max:500',
            'visibility_level' => ['sometimes', 'string', Rule::in(['private', 'unit', 'business', 'public_link'])],
            'public_token' => [
                'sometimes',
                'nullable',
                'string',
                'max:255',
                Rule::unique('docs', 'public_token')->ignore($docId, 'doc_id'),
            ],
            'is_global' => 'sometimes|boolean',
            'created_by' => 'sometimes|nullable|integer',
            'updated_by' => 'sometimes|nullable|integer',
            'deleted_by' => 'sometimes|nullable|integer',
        ];
    }
}
