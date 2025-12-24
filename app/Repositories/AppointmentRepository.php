<?php

namespace App\Repositories;

use App\Models\Appointment;
use App\Repositories\Contracts\AppointmentRepositoryInterface;
use Illuminate\Database\Eloquent\Builder;

class AppointmentRepository implements AppointmentRepositoryInterface
{
    public function all()
    {
        return Appointment::query()->paginate();
    }

    public function find($id): ?Appointment
    {
        return Appointment::query()->find($id);
    }

    public function create(array $data): Appointment
    {
        return Appointment::create($data);
    }

    public function update($id, array $data): bool
    {
        return Appointment::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return Appointment::query()->whereKey($id)->delete() > 0;
    }

    public function query(): Builder
    {
        return Appointment::query();
    }
}
