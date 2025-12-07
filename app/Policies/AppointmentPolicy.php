<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Appointment;

class AppointmentPolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, Appointment $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, Appointment $model): bool { return true; }
    public function delete(User $user, Appointment $model): bool { return true; }
}