<?php

namespace App\Services;

use App\Models\Business;
use App\Repositories\Contracts\UserChangelogViewRepositoryInterface;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;

class ChangelogService
{
    public function __construct(
        protected UserChangelogViewRepositoryInterface $changelogViewRepository
    ) {}

    public function getValidatedBusinessId(Request $request): ?int
    {
        $businessIdHeader = $request->header('X-Business-Id');
        $businessId = null;

        if ($businessIdHeader) {
            $headerValue = trim((string) $businessIdHeader);
            if ($headerValue !== '' && $headerValue !== 'null' && $headerValue !== '0' && is_numeric($headerValue)) {
                $businessId = (int) $headerValue;
                if ($businessId <= 0) {
                    $businessId = null;
                }
            }
        }

        if ($businessId !== null && ! Business::where('business_id', $businessId)->exists()) {
            Log::warning('Business não encontrado no header X-Business-Id - usando null', [
                'business_id_invalid' => $businessId,
                'path' => $request->path(),
            ]);
            $businessId = null;
        }

        return $businessId;
    }

    public function loadChangelogData(): array
    {
        $changelogPath = resource_path('changelog.json');

        if (! File::exists($changelogPath)) {
            throw new \RuntimeException('file_not_found');
        }

        $changelogContent = File::get($changelogPath);
        $changelogData = json_decode($changelogContent, true);

        if (json_last_error() !== JSON_ERROR_NONE || ! is_array($changelogData)) {
            Log::error('Erro ao decodificar changelog.json', ['error' => json_last_error_msg()]);
            throw new \RuntimeException('invalid_json');
        }

        return $changelogData;
    }

    public function buildIndexData(int $userId, ?int $businessId): array
    {
        $changelogData = $this->loadChangelogData();
        $versions = $changelogData['versions'] ?? [];

        [$processedVersions, $duplicateVersions] = $this->processVersions($versions, $userId, $businessId);

        $viewedVersions = $this->changelogViewRepository->getViewedVersions($userId, $businessId);
        $unviewedVersions = $this->getUnviewedVersions($processedVersions, $viewedVersions);

        Log::debug('[Changelog] Verificando versões não vistas', [
            'user_id' => $userId,
            'business_id' => $businessId,
            'total_versions' => count($processedVersions),
            'viewed_versions' => $viewedVersions,
            'viewed_count' => count($viewedVersions),
        ]);

        Log::debug('[Changelog] Resultado da verificação', [
            'user_id' => $userId,
            'unviewed_count' => count($unviewedVersions),
            'unviewed_versions' => array_map(fn ($v) => $v['version'], $unviewedVersions),
            'has_unviewed' => count($unviewedVersions) > 0,
        ]);

        return [
            'current_version' => $changelogData['current_version'] ?? '1.0.0',
            'processed_versions' => $processedVersions,
            'unviewed_versions' => $unviewedVersions,
            'duplicate_versions' => $duplicateVersions,
            'duplicate_warning' => $this->buildDuplicateWarning($duplicateVersions),
        ];
    }

    public function markAsViewed(int $userId, ?int $businessId, string $version): void
    {
        $this->changelogViewRepository->markAsViewed($userId, $businessId, $version);
    }

    public function markMultipleAsViewed(int $userId, ?int $businessId, array $versions): array
    {
        $marked = [];

        foreach ($versions as $version) {
            $this->changelogViewRepository->markAsViewed($userId, $businessId, $version);
            $marked[] = $version;
        }

        return $marked;
    }

    public function incrementOpenCount(int $userId, ?int $businessId, string $version)
    {
        return $this->changelogViewRepository->incrementOpenCount($userId, $businessId, $version);
    }

    public function updateVersionStatus(int $userId, ?int $businessId, string $version, array $data)
    {
        return $this->changelogViewRepository->updateVersionStatus($userId, $businessId, $version, $data);
    }

    public function getVersionData(int $userId, ?int $businessId, string $version)
    {
        return $this->changelogViewRepository->getVersionData($userId, $businessId, $version);
    }

    private function processVersions(array $versions, int $userId, ?int $businessId): array
    {
        $versionCounts = [];
        $duplicateVersions = [];

        foreach ($versions as $index => $version) {
            $versionString = $version['version'] ?? '';
            if (! isset($versionCounts[$versionString])) {
                $versionCounts[$versionString] = [];
            }
            $versionCounts[$versionString][] = $index;
        }

        foreach ($versionCounts as $versionString => $indices) {
            if (count($indices) > 1) {
                $duplicateVersions[] = $versionString;
            }
        }

        $processedVersions = [];
        $duplicateIndexes = [];

        foreach ($versions as $index => $version) {
            $versionString = $version['version'] ?? '';
            $isDuplicate = in_array($versionString, $duplicateVersions, true);

            if ($isDuplicate) {
                if (! isset($duplicateIndexes[$versionString])) {
                    $duplicateIndexes[$versionString] = 0;
                }
                $version['is_duplicate'] = true;
                $version['duplicate_index'] = $duplicateIndexes[$versionString]++;
            } else {
                $version['is_duplicate'] = false;
                $version['duplicate_index'] = 0;
            }

            $processedVersions[] = $version;
        }

        if (! empty($duplicateVersions)) {
            Log::warning('Versões duplicadas detectadas no changelog.json', [
                'duplicate_versions' => $duplicateVersions,
                'user_id' => $userId,
                'business_id' => $businessId,
            ]);
        }

        return [$processedVersions, $duplicateVersions];
    }

    private function getUnviewedVersions(array $processedVersions, array $viewedVersions): array
    {
        $unviewedVersions = [];

        foreach ($processedVersions as $version) {
            if (! in_array($version['version'], $viewedVersions, true)) {
                $unviewedVersions[] = $version;
            }
        }

        return $unviewedVersions;
    }

    private function buildDuplicateWarning(array $duplicateVersions): ?array
    {
        if (empty($duplicateVersions)) {
            return null;
        }

        return [
            'message' => __('changelog.duplicate_versions_detected'),
            'affected_versions' => $duplicateVersions,
            'recommendation' => __('changelog.duplicate_recommendation'),
            'why_happened' => __('changelog.duplicate_why_happened'),
            'how_to_fix' => __('changelog.duplicate_how_to_fix'),
        ];
    }
}
