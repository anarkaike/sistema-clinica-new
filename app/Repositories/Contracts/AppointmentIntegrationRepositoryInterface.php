<?php

namespace App\Repositories\Contracts;

use App\Models\AppointmentIntegration;

interface AppointmentIntegrationRepositoryInterface
{
    public function all();

    public function find($id): ?AppointmentIntegration;

    public function create(array $data): AppointmentIntegration;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
