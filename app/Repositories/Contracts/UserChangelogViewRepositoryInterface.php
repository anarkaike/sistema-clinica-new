<?php

namespace App\Repositories\Contracts;

use App\Models\UserChangelogView;

interface UserChangelogViewRepositoryInterface
{
    public function all();

    public function find($id): ?UserChangelogView;

    public function create(array $data): UserChangelogView;

    public function update($id, array $data): bool;

    public function delete($id): bool;

    public function query(): \Illuminate\Database\Eloquent\Builder;

    public function markAsViewed(int $userId, ?int $businessId, string $version): UserChangelogView;

    public function hasViewedVersion(int $userId, ?int $businessId, string $version): bool;

    public function getViewedVersions(int $userId, ?int $businessId): array;

    public function getVersionData(int $userId, ?int $businessId, string $version): ?UserChangelogView;

    public function incrementOpenCount(int $userId, ?int $businessId, string $version): UserChangelogView;

    public function updateVersionStatus(int $userId, ?int $businessId, string $version, array $data): UserChangelogView;
}
