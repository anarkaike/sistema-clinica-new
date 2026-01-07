<?php

namespace App\Http\Controllers\Api;

use App\Application\Finance\Commands\RegisterSaleCommand;
use App\Application\Finance\Handlers\RegisterSaleHandler;
use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\SaleRequest;
use App\Http\Requests\SyncSalesRequest;
use App\Http\Resources\SaleResource;
use App\Models\Sale;
use App\Repositories\Contracts\SaleRepositoryInterface;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Carbon;
use Orion\Http\Requests\Request;

class SaleController extends ResourceController
{
    use SyncableController;

    public function __construct(
        protected SaleRepositoryInterface $repository,
        protected RegisterSaleHandler $registerSaleHandler
    ) {
        parent::__construct();
        $this->authorizeResource(Sale::class, 'sale');
    }

    protected $model = Sale::class;

    protected $request = SaleRequest::class;

    public function searchableBy(): array
    {
        return ['notes'];
    }

    public function filterableBy(): array
    {
        return ['sale_id', 'business_id', 'business_unit_id', 'user_patient_id', 'status_lookup_id', 'created_at', 'updated_at'];
    }

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }

    public function store(Request $request): JsonResponse
    {
        $payload = $request->validated();
        $command = RegisterSaleCommand::fromArray($payload);
        $saleId = $this->registerSaleHandler->handle($command);

        $sale = Sale::with(['saleItems', 'transactions'])->findOrFail($saleId);

        return SaleResource::make($sale)
            ->response()
            ->setStatusCode(201);
    }

    public function sync(SyncSalesRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        return $this->performSync(Sale::class, $businessId, $since, $excludeIds, ['sales.sale_id as id', 'sales.deleted_at'], SaleResource::class);
    }
}

