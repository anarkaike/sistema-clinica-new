<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\User;
use App\Http\Requests\UserRequest;
use App\Http\Requests\SyncUsersRequest;
use Illuminate\Support\Carbon;
use Illuminate\Database\Eloquent\Builder;

class UserController extends ResourceController
{
    protected $model = User::class;
    protected $request = UserRequest::class;

    public function searchableBy(): array
    {
        return ['name','email','phone','full_name'];
    }

    protected function buildFetchQueryBase(\Orion\Http\Requests\Request $request, array $requestedRelations): Builder
    {
        $query = parent::buildFetchQueryBase($request, $requestedRelations);
        $term = $request->get('search');
        return $query->search($term);
    }

    public function sync(SyncUsersRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        $changedQuery = User::query()
            ->forBusiness($businessId)
            ->changedSince($since)
            ->excludeIds($excludeIds);

        $deletedQuery = User::query()
            ->select(['users.id', 'users.deleted_at'])
            ->forBusiness($businessId)
            ->onlyDeleted()
            ->when($since, function ($q) use ($since) {
                $q->where('users.deleted_at', '>=', $since);
            });

        return response()->json([
            'changed' => $changedQuery->get(),
            'deleted' => $deletedQuery->get(),
            'serverTime' => Carbon::now()->toIso8601String(),
        ]);
    }

    public function filterableBy(): array
    {
        return ['id', 'name', 'email', 'phone', 'full_name', 'created_at', 'updated_at', 'memberships.business_id'];
    }

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }
}
