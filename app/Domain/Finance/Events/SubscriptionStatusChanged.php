<?php

namespace App\Domain\Finance\Events;

/**
 * Emitido quando o status de uma assinatura (preapproval) muda via webhook.
 * Usado para aplicar/remover bloqueio de acesso do tenant por inadimplência.
 */
class SubscriptionStatusChanged
{
    public function __construct(
        public readonly int $businessId,
        public readonly string $status,
        public readonly ?string $preapprovalId = null
    ) {}

    /** Status que devem suspender o acesso do tenant. */
    public function lapsed(): bool
    {
        return in_array($this->status, ['cancelled', 'paused'], true);
    }

    /** Status que restaura o acesso do tenant. */
    public function restored(): bool
    {
        return $this->status === 'authorized';
    }
}
