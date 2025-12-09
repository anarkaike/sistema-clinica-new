<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\User;
use App\Http\Requests\UserRequest;
use App\Http\Requests\SyncUsersRequest;
use Illuminate\Support\Carbon;
use Illuminate\Database\Eloquent\Builder;

class UserController extends Controller
{
    protected $model = User::class;
    protected $request = UserRequest::class;
    protected $authorizationDisabled = true;

    public function searchableBy(): array
    {
        return ['name','email','phone','full_name'];
    }

    protected function buildFetchQueryBase(\Orion\Http\Requests\Request $request, array $requestedRelations): Builder
    {
        $query = $this->queryBuilder->buildQuery($this->newModelQuery(), $request);
        $businessId = (int) $request->get('business_id');
        if ($businessId) {
            $query->forBusiness($businessId);
        }
        $term = $request->get('search');
        $query->search($term);
        return $query;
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
