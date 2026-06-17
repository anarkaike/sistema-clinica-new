<?php

namespace App\Repositories\Contracts;

use App\Models\Appointment;
use Illuminate\Database\Eloquent\Builder;

interface AppointmentRepositoryInterface
{
    public function all();

    public function find($id): ?Appointment;

    public function create(array $data): Appointment;

    public function update($id, array $data): bool;

    public function delete($id): bool;

    public function query(): Builder;

    /**
     * Verifica se há sobreposição de horário com outro agendamento ativo
     * do mesmo profissional (user_id) no mesmo tenant (business_id).
     *
     * Agendamentos cancelados/no-show e soft-deletados são ignorados.
     */
    public function hasConflict(
        int $userId,
        int $businessId,
        string $startTime,
        string $endTime,
        ?int $ignoreAppointmentId = null
    ): bool;
}
