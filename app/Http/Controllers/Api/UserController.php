<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\SyncUsersRequest;
use App\Http\Requests\UserRequest;
use App\Models\User;
use App\Repositories\Contracts\UserRepositoryInterface;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;

class UserController extends ResourceController
{
    use SyncableController;

    public function __construct(
        protected UserRepositoryInterface $repository
    ) {
        parent::__construct();
    }

    protected $model = User::class;

    protected $request = UserRequest::class;

    public function __construct(
        protected UserRepositoryInterface $userRepository
    ) {
        parent::__construct();
    }

    public function searchableBy(): array
    {
        return ['name', 'email', 'phone', 'full_name'];
    }

    protected function buildFetchQueryBase(\Orion\Http\Requests\Request $request, array $requestedRelations): Builder
    {
        $query = parent::buildFetchQueryBase($request, $requestedRelations);
        $term = $request->get('search');

        if ($term) {
            $query->search($term);
        }

        return $query;
    }

    public function sync(SyncUsersRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        return $this->performSync(User::class, $businessId, $since, $excludeIds, ['users.id', 'users.deleted_at'], \App\Http\Resources\UserResource::class);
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
