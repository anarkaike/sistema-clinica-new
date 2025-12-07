<?php

namespace App\Policies;

use App\Models\User;
use App\Models\SaleItem;

class SaleItemPolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, SaleItem $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, SaleItem $model): bool { return true; }
    public function delete(User $user, SaleItem $model): bool { return true; }
}