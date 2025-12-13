<?php

namespace App\Support;

use Illuminate\Http\Request;

class SyncValidator
{
    public static function validate(Request $request, bool $requireBusiness = true): array
    {
        $rules = [
            'updated_since' => 'date',
            'exclude_ids' => 'array',
        ];
        if ($requireBusiness) {
            $rules['business_id'] = 'required|integer';
        } else {
            $rules['business_id'] = 'integer';
        }

        return $request->validate($rules);
    }
}
