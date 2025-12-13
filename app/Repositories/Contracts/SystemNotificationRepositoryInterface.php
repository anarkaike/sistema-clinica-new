<?php

namespace App\Repositories\Contracts;

use App\Models\SystemNotification;

interface SystemNotificationRepositoryInterface
{
    public function all();

    public function find($id): ?SystemNotification;

    public function create(array $data): SystemNotification;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
