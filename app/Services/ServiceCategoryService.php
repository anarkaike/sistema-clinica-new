<?php

namespace App\Services;

use App\Models\ServiceCategory;
use App\Models\Service;
use App\Repositories\Contracts\ServiceCategoryRepositoryInterface;
use App\Services\TenantContext;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\DB;

class ServiceCategoryService
{
    public function __construct(
        protected ServiceCategoryRepositoryInterface $repository,
        protected UploadService $uploadService
    ) {}

    /**
     * Cria ServiceCategory com tradução
     */
    public function createWithTranslation(array $data): ServiceCategory
    {
        $locale = App::getLocale();
        $name = $data['name'] ?? null;
        unset($data['name']);

        // Processar upload de imagem se fornecido
        if (isset($data['image']) && $data['image'] instanceof \Illuminate\Http\UploadedFile) {
            $data['image'] = $this->handleImageUpload($data['image'], $data['business_id'] ?? 0);
        }

        $model = $this->repository->create($data);

        // Salvar name na tabela principal e nas traduções
        if ($name !== null) {
            $model->name = $name;
            $model->setTranslation('name', $name, $locale);
            $model->save();
        }

        return $model;
    }

    /**
     * Atualiza ServiceCategory com tradução
     */
    public function updateWithTranslation(ServiceCategory $model, array $data): ServiceCategory
    {
        $locale = App::getLocale();
        $name = $data['name'] ?? null;
        unset($data['name']);

        // Processar upload de imagem se fornecido
        if (array_key_exists('image', $data)) {
            if ($data['image'] instanceof \Illuminate\Http\UploadedFile) {
                if ($model->image) {
                    try {
                        $this->uploadService->deletePath($model->image);
                    } catch (\Exception $e) {
                        // Ignore deletion errors to ensure update continues
                    }
                }
                $data['image'] = $this->handleImageUpload($data['image'], $model->business_id ?? 0);
            } elseif (is_null($data['image']) && $model->image) {
                try {
                    $this->uploadService->deletePath($model->image);
                } catch (\Exception $e) {
                    // Ignore deletion errors
                }
            }
        }

        $this->repository->update($model->service_categorie_id, $data);
        $model->refresh();

        // Salvar name na tabela principal e nas traduções
        if ($name !== null) {
            $model->name = $name;
            $model->setTranslation('name', $name, $locale);
            $model->save();
        }

        return $model->fresh();
    }

    /**
     * Processa upload de imagem e retorna o caminho
     */
    protected function handleImageUpload(\Illuminate\Http\UploadedFile $file, int $businessId): string
    {
        $dir = 'service-categories/'.$businessId.'/'.date('Y/m/d');
        $name = time().'_'.\Illuminate\Support\Str::random(8).'.'.$file->getClientOriginalExtension();
        $upload = $this->uploadService->uploadToDirectory($file, $dir, $name);

        return $upload['path'];
    }

    /**
     * Retorna categorias com seus serviços, incluindo traduções e contagens
     */
    public function getCategoriesWithServices(?string $locale = null): Collection
    {
        $locale = $locale ?? app()->getLocale();
        $fallback = config('app.fallback_locale');

        $query = $this->repository->query()
            ->with(['services'])
            ->orderBy('service_categorie_id')
            ->limit(20);

        if ($businessId = $this->resolveBusinessId()) {
            $query->forBusiness($businessId);
        }

        $categories = $query->get();

        if ($categories->isEmpty()) {
            return collect();
        }

        return $categories->map(function (ServiceCategory $category) use ($locale, $fallback) {
            $name = $category->getTranslation('name', $locale, false)
                ?? $category->getTranslation('name', $fallback, false)
                ?? $category->name;

            $items = $category->services->map(function (Service $service) use ($locale, $fallback) {
                $serviceName = $service->getTranslation('name', $locale, false)
                    ?? $service->getTranslation('name', $fallback, false)
                    ?? $service->name;

                return [
                    'id' => $service->service_id ?? $service->id,
                    'name' => $serviceName,
                    'price' => (float) ($service->price ?? 0),
                ];
            });

            return [
                'id' => $category->service_categorie_id,
                'name' => $name,
                'active' => (bool) $category->is_active,
                'count' => $items->count(),
                'items' => $items,
            ];
        });
    }

    protected function resolveBusinessId(): ?int
    {
        $request = app(Request::class);

        if (! $request) {
            return null;
        }

        $tenantContext = TenantContext::fromRequest($request);

        return $tenantContext->businessId();
    }
}
