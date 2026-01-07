<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Product;
use App\Policies\Concerns\EnforcesTenantOwnership;

class ProductPolicy
{
    use EnforcesTenantOwnership;

    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, Product $model): bool
    {
        return $this->owns($user, $model);
    }

    public function create(User $user): bool
    {
        return $this->userBusinessId($user) !== null;
    }

    public function update(User $user, Product $model): bool
    {
        return $this->owns($user, $model);
    }

    public function delete(User $user, Product $model): bool
    {
        return $this->owns($user, $model);
    }

}
