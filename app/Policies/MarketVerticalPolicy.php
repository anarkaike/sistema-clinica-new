<?php

namespace App\Policies;

use App\Models\MarketVertical;
use App\Models\User;

class MarketVerticalPolicy
{
    public function before(?User $user, string $ability): ?bool
    {
        if (in_array($ability, ['viewAny', 'view'])) {
            return true;
        }

        return null;
    }

    public function viewAny(?User $user): bool
    {
        return true;
    }

    public function view(?User $user, MarketVertical $model): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function update(User $user, MarketVertical $model): bool
    {
        return true;
    }

    public function delete(User $user, MarketVertical $model): bool
    {
        return true;
    }
}
