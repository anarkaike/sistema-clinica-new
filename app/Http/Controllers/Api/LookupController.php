<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\LookupRequest;
use App\Models\Lookup;

class LookupController extends ResourceController
{
    protected $model = Lookup::class;

    protected $request = LookupRequest::class;

    protected function businessFilterEnabled(): bool
    {
        return false;
    }

    public function searchableBy(): array
    {
        return ['type', 'value', 'label'];
    }

    public function filterableBy(): array
    {
        return ['type', 'is_active'];
    }

    public function sortableBy(): array
    {
        return ['display_order', 'label', 'type', 'value', 'created_at', 'updated_at'];
    }
}
