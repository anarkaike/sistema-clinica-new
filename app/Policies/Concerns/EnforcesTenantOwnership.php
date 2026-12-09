<?php

namespace App\Policies\Concerns;

use App\Models\User;
use App\Services\TenantContext;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Log;

trait EnforcesTenantOwnership
{
    public function userBusinessId(User $user): ?int
    {
        try {
            $request = request();
            if ($request) {
                $path = $request->path();
                if ($path && str_contains($path, 'calendar-integrations') && config('app.debug')) {
                    Log::debug('EnforcesTenantOwnership::userBusinessId - calendar-integrations', [
                        'path' => $path,
                        'x_business_id_header' => $request->header('X-Business-Id'),
                        'x_business_slug_header' => $request->header('X-Business-Slug'),
                        'session_business_id' => $request->hasSession() ? $request->session()->get('business_id') : null,
                    ]);
                }

                $tenantContext = TenantContext::fromRequest($request);
                $businessId = $tenantContext->businessId();

                if ($businessId !== null) {
                    Log::debug('EnforcesTenantOwnership::userBusinessId', [
                        'user_id' => $user->id,
                        'context_business_id' => $businessId,
                    ]);

                    return $businessId;
                }

                $id = (int) $request->header('X-Business-Id');
                if ($id) {
                    // Verificar se o usuário tem membership no business do header
                    $hasMembership = $user->memberships()
                        ->where('business_id', $id)
                        ->exists();

                    if (config('app.debug')) {
                        Log::debug('EnforcesTenantOwnership::userBusinessId - Membership check', [
                            'user_id' => $user->id,
                            'business_id' => $id,
                            'has_membership' => $hasMembership,
                        ]);
                    }

                    if ($hasMembership) {
                        return (int) $id;
                    }
                }
            }
        } catch (\Throwable $e) {
            Log::debug('EnforcesTenantOwnership::userBusinessId - Error getting context', [
                'error' => $e->getMessage(),
                'user_id' => $user->id,
            ]);
        }

        $fallbackBusinessId = $user->memberships()
            ->orderBy('created_at', 'desc')
            ->orderBy('membership_id', 'desc')
            ->value('business_id');

        if (config('app.debug')) {
            Log::debug('EnforcesTenantOwnership::userBusinessId - Using fallback', [
                'user_id' => $user->id,
                'fallback_business_id' => $fallbackBusinessId,
            ]);
        }

        return $fallbackBusinessId;
    }

    protected function modelTenantId(Model $model): ?int
    {
        // Se o modelo não foi carregado, tentar recarregar apenas se necessário
        if ($model->getKey() && ! $model->wasRecentlyCreated && ! $model->isDirty() && empty($model->getAttributes())) {
            try {
                $freshModel = $model->fresh();
                if ($freshModel) {
                    $model = $freshModel;
                }
            } catch (\Throwable $e) {
                Log::debug('EnforcesTenantOwnership::modelTenantId - Error refreshing model', [
                    'error' => $e->getMessage(),
                    'model_class' => get_class($model),
                ]);
            }
        }

        // Verificar business_id primeiro (mais comum)
        $businessId = $model->getAttribute('business_id');
        if ($businessId !== null) {
            $businessId = (int) $businessId;
            if ($businessId > 0) {
                return $businessId;
            }
        }

        // Fallback para created_by_business_id
        $createdByBusinessId = $model->getAttribute('created_by_business_id');
        if ($createdByBusinessId !== null) {
            $businessId = (int) $createdByBusinessId;
            if ($businessId > 0) {
                return $businessId;
            }
        }

        return null;
    }

    protected function owns(User $user, Model $model): bool
    {
        $userBiz = $this->userBusinessId($user);
        $modelBiz = $this->modelTenantId($model);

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
