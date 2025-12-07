<?php

namespace App\Policies;

use App\Models\User;
use App\Models\BusinessUnitHour;

class BusinessUnitHourPolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, BusinessUnitHour $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, BusinessUnitHour $model): bool { return true; }
    public function delete(User $user, BusinessUnitHour $model): bool { return true; }
}