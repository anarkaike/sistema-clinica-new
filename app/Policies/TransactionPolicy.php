<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Transaction;

class TransactionPolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, Transaction $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, Transaction $model): bool { return true; }
    public function delete(User $user, Transaction $model): bool { return true; }
}