<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\LookupRequest;
use App\Models\Lookup;

class LookupController extends ResourceController
{
    protected $model = Lookup::class;

    protected $request = LookupRequest::class;

    protected function buildFetchQuery(\Orion\Http\Requests\Request $request, array $requestedRelations): \Illuminate\Database\Eloquent\Builder
    {
        $query = parent::buildFetchQuery($request, $requestedRelations);

        // Workaround: Apply filters manually as Orion seems to ignore them in this context
        $filters = $request->get('filter', []);
        
        if (isset($filters['type'])) {
            $query->where('type', $filters['type']);
        }

        if (isset($filters['is_active'])) {
            $val = $filters['is_active'];
            // Handle both string 'true'/'false' and '1'/'0'
            if (in_array($val, ['true', '1', 1, true], true)) {
                $query->where('is_active', true);
            } elseif (in_array($val, ['false', '0', 0, false], true)) {
                $query->where('is_active', false);
            }
        }

        // Workaround: Apply search manually
        if ($search = $request->get('search')) {
            $query->where(function($q) use ($search) {
                $q->where('type', 'like', "%{$search}%")
                  ->orWhere('value', 'like', "%{$search}%")
                  ->orWhere('label', 'like', "%{$search}%");
            });
        }
        
        return $query;
    }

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
