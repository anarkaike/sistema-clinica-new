<?php

namespace App\Repositories;

use App\Models\SystemNotification;
use App\Repositories\Contracts\SystemNotificationRepositoryInterface;

class SystemNotificationRepository implements SystemNotificationRepositoryInterface
{
    public function all()
    {
        return SystemNotification::query()->paginate();
    }

    public function find($id): ?SystemNotification
    {
        return SystemNotification::query()->find($id);
    }

    public function create(array $data): SystemNotification
    {
        return SystemNotification::create($data);
    }

    public function update($id, array $data): bool
    {
        return SystemNotification::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return SystemNotification::query()->whereKey($id)->delete() > 0;
    }
}
