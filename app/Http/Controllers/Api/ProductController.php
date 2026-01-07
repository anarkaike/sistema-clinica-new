<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\ProductRequest;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;

class ProductController extends ResourceController
{
    use SyncableController;

    protected $model = Product::class;

    protected $request = ProductRequest::class;

    protected $resource = ProductResource::class;

    public function searchableBy(): array
    {
        return ['business_id', 'name', 'sku', 'description', 'price', 'is_active', 'created_by', 'updated_by', 'deleted_by'];
    }

    public function filterableBy(): array
    {
        return ['business_id', 'name', 'sku', 'description', 'price', 'is_active', 'created_by', 'updated_by', 'deleted_by'];
    }

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }

    protected function buildFetchQueryBase(\Orion\Http\Requests\Request $request, array $requestedRelations): Builder
    {
        $query = parent::buildFetchQueryBase($request, $requestedRelations);
        $term = $request->get('search');

        return $query->search($term);
    }

    public function sync(Request $request)
    {
        $validated = $request->validate([
            'business_id' => 'required|integer|exists:businesses,business_id',
            'updated_since' => 'nullable|date',
            'exclude_ids' => 'nullable|array',
            'exclude_ids.*' => 'integer',
        ]);

        $businessId = (int) ($validated['business_id'] ?? 0);
        $since = isset($validated['updated_since']) ? now()->parse($validated['updated_since']) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids'])
            ? array_map('intval', $validated['exclude_ids'])
            : [];

        return $this->performSync(
            Product::class,
            $businessId,
            $since,
            $excludeIds,
            ['product_id as id', 'deleted_at'],
            ProductResource::class
        );
    }
}
