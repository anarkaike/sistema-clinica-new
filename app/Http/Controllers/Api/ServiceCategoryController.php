<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\ServiceCategoryRequest;
use App\Http\Requests\SyncServiceCategoriesRequest;
use App\Models\ServiceCategory;
use App\Repositories\Contracts\ServiceCategoryRepositoryInterface;
use App\Services\ServiceCategoryService;
use App\Services\SyncService;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\App;
use Orion\Http\Requests\Request;

class ServiceCategoryController extends ResourceController
{
    use SyncableController;

    public function __construct(
        protected ServiceCategoryRepositoryInterface $repository,
        protected ServiceCategoryService $service,
        SyncService $syncService
    ) {
        $this->syncService = $syncService;
        parent::__construct();
    }

    protected $model = ServiceCategory::class;

    protected $request = ServiceCategoryRequest::class;

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }

    public function searchableBy(): array
    {
        return ['name'];
    }

    public function filterableBy(): array
    {
        return ['service_categorie_id', 'business_id', 'business_unit_id', 'market_vertical_id', 'is_active', 'created_at', 'updated_at'];
    }

    public function store(Request $request)
    {
        $this->authorize('create', ServiceCategory::class);

        $data = $request->validated();

        $locale = App::getLocale();
        $name = $data['name'] ?? null;
        unset($data['name']);

        $model = $this->repository->create($data);

        // Salvar name na tabela principal e nas traduções
        if ($name !== null) {
            $this->repository->update($model->service_categorie_id, ['name' => $name]);
            $model->refresh();
            $model->setTranslation('name', $name, $locale);
            $model->save();
        }

        return response()->json([
            'data' => \App\Http\Resources\ServiceCategoryResource::make($model),
            'message' => __('api.created'),
        ], 201);
    }

    public function update(Request $request, ...$args)
    {
        $id = $args[0] ?? $request->route('service_category') ?? $request->route('service-category');
        // Carregar sem escopo para permitir autorização antes do filtro
        $model = $this->repository->find($id);

        if (! $model) {
            abort(404);
        }

        $this->authorize('update', $model);

        $data = $request->validated();
        $locale = App::getLocale();
        $name = $data['name'] ?? null;
        unset($data['name']);

        $this->repository->update($model->service_categorie_id, $data);
        $model->refresh();

        // Salvar name na tabela principal e nas traduções
        if ($name !== null) {
            $this->repository->update($model->service_categorie_id, ['name' => $name]);
            $model->refresh();
            $model->setTranslation('name', $name, $locale);
            $model->save();
        }

        return $this->successResponse(
            \App\Http\Resources\ServiceCategoryResource::make($model),
            __('api.updated')
        );
    }

    public function sync(SyncServiceCategoriesRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        return $this->performSync(ServiceCategory::class, $businessId, $since, $excludeIds, ['service_categories.service_categorie_id as id', 'service_categories.deleted_at'], \App\Http\Resources\ServiceCategoryResource::class);
    }
}
