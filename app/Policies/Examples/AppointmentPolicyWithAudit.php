<?php

namespace App\Policies\Examples;

use App\Models\Appointment;
use App\Models\User;
use App\Policies\Concerns\EnforcesTenantOwnership;
use App\Policies\Concerns\LogsAuthorizationFailures;

/**
 * Exemplo de como integrar audit logging em policies.
 *
 * Este arquivo é APENAS para documentação e como modelo.
 * Copie este padrão para policies reais que precisem de audit logging.
 *
 * A integração de LogsAuthorizationFailures é OPCIONAL:
 * - Em policies simples que apenas delegam ao EnforcesTenantOwnership, não precisa
 * - Em policies com lógica custom, adicione LogsAuthorizationFailures quando quiser auditoria detalhada
 */
class AppointmentPolicyWithAudit
{
    use EnforcesTenantOwnership;
    use LogsAuthorizationFailures;

    public function viewAny(User $user): bool
    {
        if (! $this->userHasAccessToAnyBusiness($user)) {
            if ($this->shouldLogFailure()) {
                $this->logFailure(
                    $user,
                    'viewAny',
                    new Appointment(),
                    'user has no business memberships',
                    ['action' => 'list_appointments'],
                );
            }

            return false;
        }

        return true;
    }

    public function view(User $user, Appointment $appointment): bool
    {
        $allowed = $this->owns($user, $appointment);

        if (! $allowed && $this->shouldLogFailure()) {
            $this->logFailure(
                $user,
                'view',
                $appointment,
                'user does not own appointment or lack business membership',
                ['appointment_id' => $appointment->appointment_id],
            );
        }

        return $allowed;
    }

    public function create(User $user): bool
    {
        return $this->userHasAccessToAnyBusiness($user);
    }

    public function update(User $user, Appointment $appointment): bool
    {
        return $this->owns($user, $appointment);
    }

    public function delete(User $user, Appointment $appointment): bool
    {
        return $this->owns($user, $appointment);
    }

    private function userHasAccessToAnyBusiness(User $user): bool
    {
        return $user->memberships()->whereNull('deleted_at')->exists();
    }
}
