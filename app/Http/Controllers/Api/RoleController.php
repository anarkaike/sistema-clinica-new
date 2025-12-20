<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\RoleRequest;
use App\Models\Role;
use App\Repositories\Contracts\RoleRepositoryInterface;
use Illuminate\Support\Carbon;

class RoleController extends ResourceController
{
    public function __construct(
        protected RoleRepositoryInterface $repository
    ) {
        parent::__construct();
    }

    protected $model = Role::class;

    protected $request = RoleRequest::class;

    protected function businessFilterEnabled(): bool
    {
        return false;
    }

    public function sync(\Illuminate\Http\Request $request)
    {
        $updatedSince = $request->get('updated_since');
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = array_map('intval', (array) $request->get('exclude_ids', []));
        $changedQuery = $this->repository->query()->changedSince($since)->excludeIds($excludeIds);
        $deletedQuery = $this->repository->query()
            ->select(['roles.role_id as id', 'roles.deleted_at'])
            ->onlyDeleted()
            ->when($since, function ($q) use ($since) {
                $q->where('roles.deleted_at', '>=', $since);
            });

        return response()->json([
            'changed' => \App\Http\Resources\RoleResource::collection($changedQuery->get()),
            'deleted' => $deletedQuery->get(),
            'serverTime' => Carbon::now()->toIso8601String(),
        ]);
    }
}
