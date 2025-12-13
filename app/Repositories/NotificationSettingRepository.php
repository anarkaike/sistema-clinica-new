<?php

namespace App\Repositories;

use App\Models\NotificationSetting;
use App\Repositories\Contracts\NotificationSettingRepositoryInterface;

class NotificationSettingRepository implements NotificationSettingRepositoryInterface
{
    public function all()
    {
        return NotificationSetting::query()->paginate();
    }

    public function find($id): ?NotificationSetting
    {
        return NotificationSetting::query()->find($id);
    }

    public function create(array $data): NotificationSetting
    {
        return NotificationSetting::create($data);
    }

    public function update($id, array $data): bool
    {
        return NotificationSetting::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return NotificationSetting::query()->whereKey($id)->delete() > 0;
    }
}
