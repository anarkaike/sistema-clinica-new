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
                if ($path && str_contains($path, 'calendar-integrations')) {
                    Log::info('EnforcesTenantOwnership::userBusinessId - calendar-integrations', [
                        'path' => $path,
                        'x_business_id_header' => $request->header('X-Business-Id'),
                        'x_business_slug_header' => $request->header('X-Business-Slug'),
                        'session_business_id' => $request->hasSession() ? $request->session()->get('business_id') : null,
                        'user_memberships' => $user->memberships()->pluck('business_id')->all(),
                    ]);
                }

                $tenantContext = TenantContext::fromRequest($request);
                $businessId = $tenantContext->businessId();

                if ($businessId !== null) {
                    Log::info('EnforcesTenantOwnership::userBusinessId', [
                        'user_id' => $user->id,
                        'context_business_id' => $businessId,
                        'x_business_id_header' => $request->header('X-Business-Id'),
                    ]);

                    return $businessId;
                }

                $id = (int) $request->header('X-Business-Id');
                if ($id) {
                    // Verificar se o usuário tem membership no business do header
                    $hasMembership = $user->memberships()
                        ->where('business_id', $id)
                        ->exists();

                    Log::info('EnforcesTenantOwnership::userBusinessId - Membership check', [
                        'user_id' => $user->id,
                        'business_id' => $id,
                        'has_membership' => $hasMembership,
                    ]);

                    if ($hasMembership) {
                        return (int) $id;
                    }
                }
            }
        } catch (\Throwable $e) {
            /*
            Log::info('EnforcesTenantOwnership::userBusinessId - Error getting context', [
                'error' => $e->getMessage(),
                'user_id' => $user->id,
                'trace' => $e->getTraceAsString(),
            ]);
            */
        }

        $fallbackBusinessId = $user->memberships()
            ->orderBy('created_at', 'desc')
            ->orderBy('membership_id', 'desc')
            ->value('business_id');

        /*
        Log::info('EnforcesTenantOwnership::userBusinessId - Using fallback', [
            'user_id' => $user->id,
            'fallback_business_id' => $fallbackBusinessId,
        ]);
        */

        return $fallbackBusinessId;
    }

    protected function modelTenantId(Model $model): ?int
    {
        // Se o modelo tem uma chave mas não está carregado (não existe ou não tem atributos),
        // tentar recarregar do banco
        if ($model->getKey() && (! $model->exists || empty($model->getAttributes()))) {
            try {
                $freshModel = $model->fresh();
                if ($freshModel) {
                    $model = $freshModel;
                }
            } catch (\Throwable $e) {
                Log::debug('EnforcesTenantOwnership::modelTenantId - Error refreshing model', [
                    'error' => $e->getMessage(),
                    'model_class' => get_class($model),
                    'model_key' => $model->getKey(),
                ]);
            }
        }

        // Verificar business_id primeiro (mais comum)
        // Usar getAttribute para garantir que o valor seja carregado mesmo se não estiver nos atributos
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

        // Log detalhado para diagnóstico
        $logContext = [
            'policy' => static::class,
            'method' => debug_backtrace(DEBUG_BACKTRACE_IGNORE_ARGS, 2)[1]['function'] ?? 'unknown',
            'user_id' => $user->id,
            'user_business_id' => $userBiz,
            'model_class' => get_class($model),
            'model_key' => $model->getKey(),
            'model_business_id' => $modelBiz,
            'model_exists' => $model->exists,
            'model_attributes' => $model->getAttributes(),
            'model_wasRecentlyCreated' => $model->wasRecentlyCreated ?? false,
            'model_original' => $model->getOriginal(),
            'model_getAttribute_business_id' => $model->getAttribute('business_id'),
            'model_business_id_direct' => $model->business_id ?? 'NOT_SET',
        ];

        if ($modelBiz === null) {
            // Log::info('EnforcesTenantOwnership::owns - Model has no business_id, allowing', $logContext);

            return true;
        }

        $result = $userBiz !== null && $userBiz === $modelBiz;

        $requestInstance = request();
        $path = $requestInstance?->path();
        if ($path && str_contains($path, 'calendar-integrations')) {
            $tenantContextBusinessId = null;
            if ($requestInstance) {
                try {
                    $tenantContextBusinessId = \App\Services\TenantContext::fromRequest($requestInstance)->businessId();
                } catch (\Throwable $e) {
                    $tenantContextBusinessId = null;
                }
            }

            Log::info('CalendarIntegrationPolicy::owns', array_merge($logContext, [
                'request_path' => $path,
                'request_method' => $requestInstance?->method(),
                'x_business_id_header' => $requestInstance?->header('X-Business-Id'),
                'x_business_slug_header' => $requestInstance?->header('X-Business-Slug'),
                'tenant_context_business_id' => $tenantContextBusinessId,
            ]));
        }

        if (! $result) {
            // Sempre logar falhas com INFO para garantir visibilidade em testes
            dump('EnforcesTenantOwnership::owns - Authorization DENIED', array_merge($logContext, [
                'reason' => $userBiz === null ? 'user_has_no_business' : 'business_mismatch',
                'user_business_id' => $userBiz,
                'model_business_id' => $modelBiz,
                'request_headers' => request()?->headers->all() ?? [],
                'x_business_id_header' => request()?->header('X-Business-Id'),
            ]));
            Log::info('EnforcesTenantOwnership::owns - Authorization DENIED', array_merge($logContext, [
                'reason' => $userBiz === null ? 'user_has_no_business' : 'business_mismatch',
                'user_business_id' => $userBiz,
                'model_business_id' => $modelBiz,
                'request_headers' => request()?->headers->all() ?? [],
                'x_business_id_header' => request()?->header('X-Business-Id'),
            ]));
        }

        return $result;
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
