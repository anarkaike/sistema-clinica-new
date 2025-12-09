<?php

namespace App\Http\Requests\Integrations\Evolution\Upload;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class UploadMediaFileRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'number' => ['required','string'],
            'file' => ['required','file'],
        ];
    }

    public function messages(): array
    {
        return [
            'file.required' => 'Envie o arquivo de mídia no campo multipart "file".',
        ];
    }
}

