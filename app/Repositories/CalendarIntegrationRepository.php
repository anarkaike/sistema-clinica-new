<?php

namespace App\Repositories;

use App\Models\CalendarIntegration;
use App\Repositories\Contracts\CalendarIntegrationRepositoryInterface;

class CalendarIntegrationRepository implements CalendarIntegrationRepositoryInterface
{
    public function all()
    {
        return CalendarIntegration::query()->paginate();
    }

    public function find($id): ?CalendarIntegration
    {
        return CalendarIntegration::query()->find($id);
    }

    public function create(array $data): CalendarIntegration
    {
        return CalendarIntegration::create($data);
    }

    public function update($id, array $data): bool
    {
        return CalendarIntegration::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return CalendarIntegration::query()->whereKey($id)->delete() > 0;
    }
}
