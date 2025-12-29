<?php

namespace App\Services;

use App\Http\Resources\UserResource;
use App\Models\User;
use App\Repositories\Contracts\UserRepositoryInterface;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;

class UserService
{
    public function __construct(
        protected UserRepositoryInterface $userRepository,
        protected SyncService $syncService
    ) {
    }

    public function findUser($id)
    {
        return $this->userRepository->find($id);
    }

    public function performSync(int $businessId, ?Carbon $since, array $excludeIds): array
    {
        return $this->syncService->sync(
            User::class,
            $businessId,
            $since,
            $excludeIds,
            ['users.id as id', 'users.deleted_at'],
            UserResource::class
        );
    }

    public function buildUserQuery(int $businessId, bool $isAdminSaas): Builder
    {
        $query = User::query()->forBusiness($businessId);

        if (! $isAdminSaas) {
            $query->whereDoesntHave('memberships', function ($membership) use ($businessId) {
                $membership->where('business_id', $businessId)
                    ->whereNull('deleted_at')
                    ->whereHas('role', function ($roleQuery) {
                        $roleQuery->where(function ($roleFilters) {
                            $roleFilters->where('slug', 'admin-saas')
                                ->orWhere('is_admin_saas', true);
                        });
                    });
            });
        }

        return $query;
    }
}
