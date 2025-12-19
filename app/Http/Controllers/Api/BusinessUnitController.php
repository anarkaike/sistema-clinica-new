<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Resources\BusinessUnitResource;
use App\Http\Requests\BusinessUnitRequest;
use App\Models\BusinessUnit;
use App\Services\TenantContext;
use App\Support\SyncValidator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;
use Orion\Http\Requests\Request;

class BusinessUnitController extends ResourceController
{
    use SyncableController;

    protected $model = BusinessUnit::class;

    protected $request = BusinessUnitRequest::class;

    public function __construct()
    {
        parent::__construct();
        // $this->authorizeResource(BusinessUnit::class, 'business_unit');
    }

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

    protected function buildFetchQueryBase(\Orion\Http\Requests\Request $request, array $requestedRelations): Builder
    {
        $model = $this->resolveModel();
        $query = $model->newQuery();
        $ctx = TenantContext::fromRequest($request);
        $businessId = (int) ($ctx->businessId() ?: 0);
        if ($businessId) {
            if (method_exists($model, 'scopeForBusiness')) {
                $query = $query->forBusiness($businessId);
            } else {
                $table = $model->getTable();
                $query->where($table.'.business_id', $businessId);
            }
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

    public function sync(\Illuminate\Http\Request $request)
    {
        $validated = SyncValidator::validate($request, true);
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
        $key = $args[0] ?? $request->route('business_unit');
        /** @var BusinessUnit $unit */
        $unit = $this->resolveModel()->findOrFail($key);
        $this->authorize('update', $unit);
        
        $data = $request->validated();
        
        $unit->fill(\Illuminate\Support\Arr::except($data, ['hours']));
        $unit->save();

        if ($request->has('hours')) {
            // Remove existing hours to allow full sync (handling multiple intervals and removals)
            $unit->businessUnitHours()->delete();

            $hours = $request->input('hours');
            foreach ($hours as $hour) {
                // Only create if closed or has valid times
                if (($hour['is_closed'] ?? false) || (!empty($hour['opening_time']) && !empty($hour['closing_time']))) {
                    $unit->businessUnitHours()->create([
                        'day_of_week' => $hour['day_of_week'],
                        'opening_time' => $hour['opening_time'] ?? null,
                        'closing_time' => $hour['closing_time'] ?? null,
                        'is_closed' => $hour['is_closed'] ?? false,
                    ]);
                }
            }
        }

        return new BusinessUnitResource($unit->load('businessUnitHours'));
    }
}
