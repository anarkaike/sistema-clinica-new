<?php

namespace App\Repositories\Contracts;

use App\Models\CalendarIntegration;

interface CalendarIntegrationRepositoryInterface
{
    public function all();

    public function find($id): ?CalendarIntegration;

    public function create(array $data): CalendarIntegration;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
