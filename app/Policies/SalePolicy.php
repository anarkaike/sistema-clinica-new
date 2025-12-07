<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Sale;

class SalePolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, Sale $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, Sale $model): bool { return true; }
    public function delete(User $user, Sale $model): bool { return true; }
}