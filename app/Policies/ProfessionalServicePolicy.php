<?php

namespace App\Policies;

use App\Models\User;
use App\Models\ProfessionalService;

class ProfessionalServicePolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, ProfessionalService $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, ProfessionalService $model): bool { return true; }
    public function delete(User $user, ProfessionalService $model): bool { return true; }
}