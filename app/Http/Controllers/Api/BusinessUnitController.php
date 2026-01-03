<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\BusinessUnitRequest;
use App\Http\Requests\SyncBusinessUnitsRequest;
use App\Http\Resources\BusinessUnitResource;
use App\Models\BusinessUnit;
use App\Repositories\Contracts\BusinessUnitRepositoryInterface;
use App\Services\BusinessUnitService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;
use Orion\Http\Requests\Request;

class BusinessUnitController extends ResourceController
{
    use SyncableController;

    public function __construct(
        protected BusinessUnitRepositoryInterface $repository,
        protected BusinessUnitService $service
    ) {
        parent::__construct();
        // $this->authorizeResource(BusinessUnit::class, 'business_unit');
    }

    protected $model = BusinessUnit::class;

    protected $request = BusinessUnitRequest::class;

    public function searchableBy(): array
    {
        return ['name', 'email', 'phone', 'address'];
    }

    public function filterableBy(): array
    {
        return ['business_unit_id', 'business_id', 'name', 'created_at', 'updated_at'];
    }

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }

    public function includes(): array
    {
        return ['businessUnitHours'];
    }

    protected function buildFetchQueryBase(\Orion\Http\Requests\Request $request, array $requestedRelations): Builder
    {
        // Chama o método pai para processar relacionamentos e filtros do Orion
        $query = parent::buildFetchQueryBase($request, $requestedRelations);

        // Aplica eager loading dos relacionamentos solicitados
        if (! empty($requestedRelations)) {
            $query->with($requestedRelations);
        }

        $term = $request->get('search');
        if ($term) {
            $like = '%'.$term.'%';
            $query->where(function ($q) use ($like) {
                $q->where('name', 'like', $like)
                    ->orWhere('email', 'like', $like)
                    ->orWhere('phone', 'like', $like)
                    ->orWhere('address', 'like', $like);
            });
        }

        return $query;
    }

    public function sync(SyncBusinessUnitsRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        return $this->performSync(
            BusinessUnit::class,
            $businessId,
            $since,
            $excludeIds,
            ['business_units.business_unit_id as id', 'business_units.deleted_at'],
            BusinessUnitResource::class
        );
    }

    public function update(Request $request, ...$args)
    {
        $identifier = $args[0] ?? $request->route('business_unit') ?? $request->route('business-unit');
        $unitId = $identifier instanceof BusinessUnit ? $identifier->business_unit_id : $identifier;

        $unit = $this->repository->find($unitId);

        if (! $unit) {
            abort(404);
        }

        $this->authorize('update', $unit);

        $data = $request->validated();
        $hours = $request->has('hours') ? $request->input('hours') : null;

        $unit = $this->service->updateWithHours($unit, $data, $hours);

        return new BusinessUnitResource($unit);
    }
}
