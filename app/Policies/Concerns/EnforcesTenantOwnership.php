<?php

namespace App\Policies\Concerns;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use App\Services\TenantContext;

trait EnforcesTenantOwnership
{
    protected function userBusinessId(User $user): ?int
    {
        try {
            $ctx = TenantContext::fromRequest(request());
            $id = $ctx->businessId();
            if ($id) {
                // Verificar se o usuário tem membership no business do header
                $hasMembership = $user->memberships()
                    ->where('business_id', $id)
                    ->exists();
                if ($hasMembership) {
                    return (int) $id;
                }
            }
        } catch (\Throwable $e) {
        }
        return $user->memberships()
            ->orderBy('created_at', 'desc')
            ->orderBy('membership_id', 'desc')
            ->value('business_id');
    }

    protected function modelTenantId(Model $model): ?int
    {
        if (isset($model->business_id) && (int) $model->business_id) {
            return (int) $model->business_id;
        }
        if (isset($model->created_by_business_id) && (int) $model->created_by_business_id) {
            return (int) $model->created_by_business_id;
        }

        return null;
    }

    protected function owns(User $user, Model $model): bool
    {
        $userBiz = $this->userBusinessId($user);
        $modelBiz = $this->modelTenantId($model);

        if ($modelBiz === null) {
            return true;
        }

        return $userBiz !== null && $userBiz === $modelBiz;
    }

    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, Model $model): bool
    {
        return $this->owns($user, $model);
    }

    public function create(User $user): bool
    {
        return $this->userBusinessId($user) !== null;
    }

    public function update(User $user, Model $model): bool
    {
        return $this->owns($user, $model);
    }

    public function delete(User $user, Model $model): bool
    {
        return $this->owns($user, $model);
    }
}
