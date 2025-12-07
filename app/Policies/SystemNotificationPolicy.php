<?php

namespace App\Policies;

use App\Models\User;
use App\Models\SystemNotification;

class SystemNotificationPolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, SystemNotification $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, SystemNotification $model): bool { return true; }
    public function delete(User $user, SystemNotification $model): bool { return true; }
}