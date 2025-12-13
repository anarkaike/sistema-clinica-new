<?php

namespace App\Repositories\Contracts;

use App\Models\NotificationSetting;

interface NotificationSettingRepositoryInterface
{
    public function all();

    public function find($id): ?NotificationSetting;

    public function create(array $data): NotificationSetting;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
