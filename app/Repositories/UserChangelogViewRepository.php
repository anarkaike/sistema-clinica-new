<?php

namespace App\Repositories;

use App\Models\UserChangelogView;
use App\Repositories\Contracts\UserChangelogViewRepositoryInterface;

class UserChangelogViewRepository implements UserChangelogViewRepositoryInterface
{
    public function all()
    {
        return UserChangelogView::query()->paginate();
    }

    public function find($id): ?UserChangelogView
    {
        return UserChangelogView::query()->find($id);
    }

    public function create(array $data): UserChangelogView
    {
        return UserChangelogView::create($data);
    }

    public function update($id, array $data): bool
    {
        return UserChangelogView::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return UserChangelogView::query()->whereKey($id)->delete() > 0;
    }

    public function query(): \Illuminate\Database\Eloquent\Builder
    {
        return UserChangelogView::query();
    }

    public function markAsViewed(int $userId, ?int $businessId, string $version): UserChangelogView
    {
        $view = UserChangelogView::where('user_id', $userId)
            ->where('version', $version)
            ->when($businessId !== null, function ($query) use ($businessId) {
                $query->where('business_id', $businessId);
            }, function ($query) {
                $query->whereNull('business_id');
            })
            ->first();

        if (! $view) {
            $view = UserChangelogView::create([
                'user_id' => $userId,
                'version' => $version,
                'business_id' => $businessId,
                'viewed_at' => now(),
                'is_opened' => now(),
                'is_viewed' => true,
                'is_tested' => false,
                'is_readed' => false,
                'open_count' => 0,
            ]);
        } else {
            // Atualiza para marcar como visto se ainda não estiver
            if (! $view->is_viewed) {
                $view->update([
                    'is_viewed' => true,
                    'viewed_at' => $view->viewed_at ?? now(),
                    'is_opened' => $view->is_opened ?? now(),
                ]);
                $view->refresh();
            }
        }

        return $view;
    }

    public function hasViewedVersion(int $userId, ?int $businessId, string $version): bool
    {
        return UserChangelogView::query()
            ->where('user_id', $userId)
            ->where('version', $version)
            ->exists();
    }

    public function getViewedVersions(int $userId, ?int $businessId): array
    {
        $query = UserChangelogView::query()
            ->where('user_id', $userId)
            ->where('is_viewed', true)
            ->when($businessId !== null, function ($query) use ($businessId) {
                $query->where('business_id', $businessId);
            }, function ($query) {
                $query->whereNull('business_id');
            });

        $versions = $query->pluck('version')->toArray();

        \Illuminate\Support\Facades\Log::debug('[Changelog] getViewedVersions', [
            'user_id' => $userId,
            'business_id' => $businessId,
            'viewed_versions' => $versions,
            'count' => count($versions),
            'sql' => $query->toSql(),
            'bindings' => $query->getBindings(),
        ]);

        return $versions;
    }

    public function getVersionData(int $userId, ?int $businessId, string $version): ?UserChangelogView
    {
        return UserChangelogView::query()
            ->where('user_id', $userId)
            ->where('version', $version)
            ->when($businessId !== null, function ($query) use ($businessId) {
                $query->where('business_id', $businessId);
            }, function ($query) {
                $query->whereNull('business_id');
            })
            ->first();
    }

    public function incrementOpenCount(int $userId, ?int $businessId, string $version): UserChangelogView
    {
        \Illuminate\Support\Facades\Log::info('Repositório incrementOpenCount - Início', [
            'user_id' => $userId,
            'business_id' => $businessId,
            'version' => $version,
        ]);

        try {
            // Busca primeiro se existe
            $view = UserChangelogView::where('user_id', $userId)
                ->where('version', $version)
                ->when($businessId !== null, function ($query) use ($businessId) {
                    $query->where('business_id', $businessId);
                }, function ($query) {
                    $query->whereNull('business_id');
                })
                ->first();

            // Se não existe, cria
            if (! $view) {
                $view = UserChangelogView::create([
                    'user_id' => $userId,
                    'version' => $version,
                    'business_id' => $businessId,
                    'viewed_at' => now(),
                    'is_opened' => now(),
                    'is_viewed' => true,
                    'is_tested' => false,
                    'is_readed' => false,
                    'open_count' => 0,
                ]);
            } else {
                // Se existe mas ainda não foi marcado como visto, marca agora
                $isFirstTime = ! $view->is_viewed;
                if ($isFirstTime) {
                    $view->update([
                        'is_viewed' => true,
                        'is_opened' => $view->is_opened ?? now(),
                    ]);
                }
            }

            \Illuminate\Support\Facades\Log::info('Repositório incrementOpenCount - Registro encontrado/criado', [
                'view_id' => $view->user_changelog_view_id,
                'open_count_antes' => $view->open_count,
            ]);

            $view->increment('open_count');
            $view->refresh();

            \Illuminate\Support\Facades\Log::info('Repositório incrementOpenCount - Sucesso', [
                'view_id' => $view->user_changelog_view_id,
                'open_count_depois' => $view->open_count,
            ]);

            return $view;
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::error('Erro no incrementOpenCount do repositório', [
                'error' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
                'user_id' => $userId,
                'business_id' => $businessId,
                'version' => $version,
                'trace' => $e->getTraceAsString(),
                'exception_class' => get_class($e),
            ]);
            throw $e;
        }
    }

    public function updateVersionStatus(int $userId, ?int $businessId, string $version, array $data): UserChangelogView
    {
        try {
            // Busca primeiro se existe
            $view = UserChangelogView::where('user_id', $userId)
                ->where('version', $version)
                ->when($businessId !== null, function ($query) use ($businessId) {
                    $query->where('business_id', $businessId);
                }, function ($query) {
                    $query->whereNull('business_id');
                })
                ->first();

            // Se não existe, cria
            if (! $view) {
                $view = UserChangelogView::create([
                    'user_id' => $userId,
                    'version' => $version,
                    'business_id' => $businessId,
                    'viewed_at' => now(),
                    'is_viewed' => false,
                    'is_tested' => false,
                    'is_readed' => false,
                    'open_count' => 0,
                ]);
            }

            // Remove is_opened dos dados para garantir que não seja atualizado manualmente
            $updateData = $data;
            unset($updateData['is_opened']);

            \Illuminate\Support\Facades\Log::info('Atualizando view no repositório', [
                'user_id' => $userId,
                'version' => $version,
                'data' => $updateData,
                'view_id' => $view->user_changelog_view_id,
            ]);

            $view->update($updateData);
            $view->refresh();

            \Illuminate\Support\Facades\Log::info('View atualizado com sucesso', [
                'view_id' => $view->user_changelog_view_id,
                'is_viewed' => $view->is_viewed,
                'is_tested' => $view->is_tested,
            ]);

            return $view;
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::error('Erro no updateVersionStatus do repositório', [
                'error' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
                'user_id' => $userId,
                'business_id' => $businessId,
                'version' => $version,
                'data' => $data,
                'trace' => $e->getTraceAsString(),
            ]);
            throw $e;
        }
    }
}
