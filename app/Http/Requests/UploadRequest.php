<?php

namespace App\Http\Requests;


class UploadRequest extends Request
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return match ($this->route()?->getActionMethod()) {
            'store' => $this->storeRules(),
            'sign' => $this->signRules(),
            default => [],
        };
    }

    public function storeRules(): array
    {
        return [
            'file' => [
                'required',
                'file',
                'mimes:jpeg,jpg,png,webp,svg',
                'mimetypes:image/jpeg,image/png,image/webp,image/svg+xml',
                'max:5120',
            ],
        ];
    }

    public function signRules(): array
    {
        return [
            'path' => ['nullable', 'string'],
            'url' => ['nullable', 'string'],
            'expires_minutes' => ['nullable', 'integer', 'min:1', 'max:10080'],
        ];
    }
}
