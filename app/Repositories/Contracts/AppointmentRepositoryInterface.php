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
}
