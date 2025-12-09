<?php

namespace App\Http\Requests\Integrations\Evolution\Template;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class TemplateCreateRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'name' => ['required','string'],
            'category' => ['required','string','in:AUTHENTICATION,MARKETING,UTILITY'],
            'allowCategoryChange' => ['nullable','boolean'],
            'language' => ['required','string'],
            'components' => ['required','array','min:1'],
        ];
    }

    public function messages(): array
    {
        return [
            'category.in' => 'A categoria deve ser AUTHENTICATION, MARKETING ou UTILITY.',
            'components.required' => 'Informe os componentes do template (corpo, botões, etc.).',
        ];
    }
}

