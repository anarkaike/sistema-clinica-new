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

    /**
     * Sync work schedules for a user (Nested Resources Pattern)
     * 
     * @param int $userId
     * @param array $schedules Array of work schedules from request
     * @param int|null $businessId Optional business context
     * @return void
     */
    public function syncWorkSchedules(int $userId, array $schedules, ?int $businessId = null): void
    {
        $user = User::findOrFail($userId);
        
        // Get existing schedules for this user (and business if provided)
        $existingQuery = $user->workSchedules();
        if ($businessId) {
            $existingQuery->where('business_id', $businessId);
        }
        $existing = $existingQuery->get();
        
        // Track IDs to keep
        $keepIds = [];
        
        foreach ($schedules as $scheduleData) {
            // Normalize data
            $normalized = [
                'user_id' => $userId,
                'business_id' => $businessId ?? $scheduleData['business_id'] ?? null,
                'business_unit_id' => $scheduleData['business_unit_id'] ?? null,
                'day_of_week' => (int) $scheduleData['day_of_week'],
                'period_type' => substr($scheduleData['period_type'], 0, 20),
                'start_time' => $scheduleData['start_time'],
                'end_time' => $scheduleData['end_time'],
            ];
            
            // Update or create
            if (isset($scheduleData['user_work_schedule_id']) && $scheduleData['user_work_schedule_id']) {
                $schedule = $existing->firstWhere('user_work_schedule_id', $scheduleData['user_work_schedule_id']);
                if ($schedule) {
                    $schedule->update($normalized);
                    $keepIds[] = $schedule->user_work_schedule_id;
                }
            } else {
                $created = $user->workSchedules()->create($normalized);
                $keepIds[] = $created->user_work_schedule_id;
            }
        }
        
        // Delete schedules not in the new list (cascade delete)
        $existingQuery = $user->workSchedules();
        if ($businessId) {
            $existingQuery->where('business_id', $businessId);
        }
        $existingQuery->whereNotIn('user_work_schedule_id', $keepIds)->delete();
    }
}
