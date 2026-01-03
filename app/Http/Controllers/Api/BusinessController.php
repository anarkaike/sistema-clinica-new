<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\BusinessRequest;
use App\Http\Resources\BusinessResource;
use App\Models\Business;
use App\Services\BusinessService;
use Illuminate\Database\Eloquent\Builder;
use Orion\Http\Requests\Request;

class BusinessController extends ResourceController
{
    public function __construct(
        protected BusinessService $service
    ) {
        parent::__construct();
    }

    protected $model = Business::class;

    protected $request = BusinessRequest::class;

    /**
     * Desabilita filtro de business porque a tabela businesses é a própria entidade de tenant
     * Não faz sentido filtrar businesses por business_id
     */
    protected function businessFilterEnabled(): bool
    {
        return false;
    }

    protected function buildFetchQueryBase(Request $request, array $requestedRelations): Builder
    {
        $query = parent::buildFetchQueryBase($request, $requestedRelations);
        $term = trim((string) $request->get('search', ''));

        if ($term === '') {
            return $query;
        }

        $pattern = '%'.mb_strtolower($term).'%';

        return $query->where(function (Builder $q) use ($pattern) {
            $q->whereRaw('LOWER(businesses.name) LIKE ?', [$pattern])
                ->orWhereRaw('LOWER(COALESCE(businesses.domain, \'\')) LIKE ?', [$pattern])
                ->orWhereRaw('LOWER(COALESCE(businesses.slug, \'\')) LIKE ?', [$pattern]);
        });
    }

    public function update(Request $request, ...$args)
    {
        $id = $args[0] ?? $request->route('business');
        $business = $this->service->findBusiness($id);

        if (! $business) {
            abort(404);
        }

        $data = $request->validated();

        // Usa Service para merge de colors e images
        if ($request->has('colors') || $request->has('images')) {
            $business = $this->service->updateWithMerge($business, $data);
        } else {
            $business = $this->service->updateBusiness($business->business_id, $data);
        }

        return $this->successResponse(
            BusinessResource::make($business),
            __('api.updated')
        );
    }
}
