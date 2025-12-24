<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\BusinessRequest;
use App\Http\Resources\BusinessResource;
use App\Models\Business;
use App\Repositories\Contracts\BusinessRepositoryInterface;
use App\Services\BusinessService;
use Orion\Http\Requests\Request;

class BusinessController extends ResourceController
{
    public function __construct(
        protected BusinessRepositoryInterface $repository,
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

    public function update(Request $request, ...$args)
    {
        $id = $args[0] ?? $request->route('business');
        $business = $this->repository->find($id);

        if (! $business) {
            abort(404);
        }

        $data = $request->validated();

        // Usa Service para merge de colors e images
        if ($request->has('colors') || $request->has('images')) {
            $business = $this->service->updateWithMerge($business, $data);
        } else {
            $this->repository->update($business->business_id, $data);
            $business = $business->fresh();
        }

        return $this->successResponse(
            BusinessResource::make($business),
            __('api.updated')
        );
    }
}
