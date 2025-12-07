<?php

namespace App\Policies;

use App\Models\User;
use App\Models\AppointmentIntegration;

class AppointmentIntegrationPolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, AppointmentIntegration $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, AppointmentIntegration $model): bool { return true; }
    public function delete(User $user, AppointmentIntegration $model): bool { return true; }
}