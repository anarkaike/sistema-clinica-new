<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class MigrationRequest extends Request
{
    public function commonRules(): array
    {
        return ['migration' => '', 'batch' => 'integer'];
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