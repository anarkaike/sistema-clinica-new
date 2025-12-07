<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;
use Illuminate\Validation\Rule;

class MigrationRequest extends Request
{
    public function commonRules(): array
    {
        return ['migration' => 'required|string|max:255', 'batch' => 'required|integer'];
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