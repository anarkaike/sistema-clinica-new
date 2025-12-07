<?php

namespace App\Policies;

use App\Models\User;
use App\Models\PatientFeedback;

class PatientFeedbackPolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, PatientFeedback $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, PatientFeedback $model): bool { return true; }
    public function delete(User $user, PatientFeedback $model): bool { return true; }
}