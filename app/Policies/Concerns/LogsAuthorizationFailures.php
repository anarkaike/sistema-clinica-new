<?php

namespace App\Policies\Concerns;

use App\Models\AuthorizationFailure;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;

/**
 * Trait que registra falhas de autorização para auditoria e análise.
 *
 * Automaticamente captura:
 * - Quem tentou acessar (user_id)
 * - Qual ação (ability)
 * - Qual recurso (model_class, model_id)
 * - Por que foi negado (reason)
 * - Contexto da requisição (IP, User-Agent, contexto customizado)
 *
 * @mixin \App\Policies\BasePolicy
 */
trait LogsAuthorizationFailures
{
    protected function logFailure(
        User $user,
        string $ability,
        Model $model,
        string $reason,
        ?array $context = null,
    ): void {
        if (! config('app.debug') && ! config('authorization.audit_logging_enabled')) {
            return;
        }

        AuthorizationFailure::recordFailure(
            user: $user,
            ability: $ability,
            model: $model,
            reason: $reason,
            context: $context,
        );
    }

    protected function shouldLogFailure(): bool
    {
        return config('app.debug') || config('authorization.audit_logging_enabled', false);
    }
}
