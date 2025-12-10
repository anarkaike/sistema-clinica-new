<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

abstract class BaseResource extends JsonResource
{
    protected function iso($value): ?string
    {
        return optional($value)->toIso8601String();
    }
}
