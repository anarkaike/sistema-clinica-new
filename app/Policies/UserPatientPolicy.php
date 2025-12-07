<?php

namespace App\Policies;

use App\Models\User;
use App\Models\UserPatient;

class UserPatientPolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, UserPatient $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, UserPatient $model): bool { return true; }
    public function delete(User $user, UserPatient $model): bool { return true; }
}