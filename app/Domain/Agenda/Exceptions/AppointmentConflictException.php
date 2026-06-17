<?php

namespace App\Domain\Agenda\Exceptions;

use RuntimeException;

/**
 * Lançada quando um agendamento conflita (sobreposição de horário) com outro
 * agendamento ativo do mesmo profissional no mesmo tenant.
 *
 * O renderizador de exceções (bootstrap/app.php) usa getStatusCode() para
 * responder 409 Conflict em requisições JSON.
 */
class AppointmentConflictException extends RuntimeException
{
    public function getStatusCode(): int
    {
        return 409;
    }

    public static function forSlot(int $userId, string $start, string $end): self
    {
        return new self(sprintf(
            'Conflito de horário: o profissional %d já possui um agendamento entre %s e %s.',
            $userId,
            $start,
            $end
        ));
    }
}
