<?php

namespace App\Repositories;

use App\Models\AppointmentIntegration;
use App\Repositories\Contracts\AppointmentIntegrationRepositoryInterface;

class AppointmentIntegrationRepository implements AppointmentIntegrationRepositoryInterface
{
    public function all()
    {
        return AppointmentIntegration::query()->paginate();
    }

    public function find($id): ?AppointmentIntegration
    {
        return AppointmentIntegration::query()->find($id);
    }

    public function create(array $data): AppointmentIntegration
    {
        return AppointmentIntegration::create($data);
    }

    public function update($id, array $data): bool
    {
        return AppointmentIntegration::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return AppointmentIntegration::query()->whereKey($id)->delete() > 0;
    }
}
