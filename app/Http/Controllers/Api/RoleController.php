<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\Role;
use App\Http\Requests\RoleRequest;
use Illuminate\Support\Carbon;
 

class RoleController extends ResourceController
{
    protected $model = Role::class;
    protected $request = RoleRequest::class;
    protected function businessFilterEnabled(): bool { return false; }

    public function sync(\Illuminate\Http\Request $request)
    {
        $updatedSince = $request->get('updated_since');
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = array_map('intval', (array) $request->get('exclude_ids', []));
        $changedQuery = Role::query()->changedSince($since)->excludeIds($excludeIds);
        $deletedQuery = Role::query()
            ->select(['roles.role_id as id', 'roles.deleted_at'])
            ->onlyDeleted()
            ->when($since, function ($q) use ($since) { $q->where('roles.deleted_at', '>=', $since); });
        return response()->json([
            'changed' => \App\Http\Resources\RoleResource::collection($changedQuery->get()),
            'deleted' => $deletedQuery->get(),
            'serverTime' => Carbon::now()->toIso8601String(),
        ]);
    }
}
