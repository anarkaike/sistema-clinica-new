<?php

namespace App\Policies;

use App\Models\User;
use App\Models\CalendarIntegration;

class CalendarIntegrationPolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, CalendarIntegration $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, CalendarIntegration $model): bool { return true; }
    public function delete(User $user, CalendarIntegration $model): bool { return true; }
}