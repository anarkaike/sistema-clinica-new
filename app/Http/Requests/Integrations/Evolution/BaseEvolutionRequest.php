<?php

namespace App\Http\Requests\Integrations\Evolution;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Http\Exceptions\HttpResponseException;

abstract class BaseEvolutionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function failedValidation(Validator $validator)
    {
        $errors = $validator->errors()->toArray();
        $first = $validator->errors()->first();
        throw new HttpResponseException(response()->json([
            'type' => 'https://httpstatuses.com/422',
            'title' => 'Dados inválidos',
            'status' => 422,
            'detail' => $first,
            'errors' => $errors,
            'request_id' => (string)($this->headers->get('X-Request-Id') ?: ''),
        ], 422));
    }

    public function attributes(): array
    {
        return [
            'business_id' => 'business_id',
            'instance' => 'instância Evolution',
            'instanceName' => 'nome da instância',
            'number' => 'número/JID',
            'text' => 'texto',
            'media' => 'mídia',
            'file' => 'arquivo',
            'caption' => 'legenda',
            'buttons' => 'botões',
            'sections' => 'seções',
            'values' => 'opções da enquete',
            'presence' => 'presença',
            'groupJid' => 'JID do grupo',
            'participants' => 'participantes',
            'id' => 'identificador do arquivo',
        ];
    }
}
