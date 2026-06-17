<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class LookupRequest extends Request
{
    public function commonRules(): array
    {
        return [
            'type' => 'required|string|max:100',
            'value' => 'required|string|max:100',
            'label' => 'required|string|max:255',
            'display_order' => 'required|integer|min:0',
            'is_active' => 'required|boolean',
            'metadata' => 'nullable|array',
            'color_hex' => 'nullable|string|max:9|regex:/^#?[0-9a-fA-F]{3,8}$/',
        ];
    }

    public function storeRules(): array
    {
        return $this->mergeValueRules();
    }

    public function updateRules(): array
    {
        return $this->mergeValueRules($this->route('lookup'));
    }

    protected function mergeValueRules(?int $ignoreId = null): array
    {
        $rules = $this->commonRules();
        $valueRules = ['required', 'string', 'max:100'];

        if ($type = $this->input('type')) {
            $uniqueRule = Rule::unique('lookups')->where(fn ($query) => $query->where('type', $type));

            if ($ignoreId) {
                $uniqueRule->ignore($ignoreId, 'lookup_id');
            }

            $valueRules[] = $uniqueRule;
        }

        $rules['value'] = $valueRules;

        return $rules;
    }

    public function messages(): array
    {
        return [
            'color_hex.regex' => 'Código hexadecimal inválido. Use formato #RGB, #RRGGBB, #RGBA ou #RRGGBBAA',
            'value.unique' => 'Valor já existe para o tipo selecionado',
        ];
    }
}
