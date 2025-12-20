<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\SaleRequest;
use App\Models\Sale;
use App\Repositories\Contracts\SaleRepositoryInterface;

class SaleController extends ResourceController
{
    public function __construct(
        protected SaleRepositoryInterface $repository
    ) {
        parent::__construct();
        $this->authorizeResource(Sale::class, 'sale');
    }

    protected $model = Sale::class;

    protected $request = SaleRequest::class;

    public function searchableBy(): array
    {
        return ['status', 'notes'];
    }

    public function filterableBy(): array
    {
        return ['sale_id', 'business_id', 'business_unit_id', 'user_patient_id', 'status', 'created_at', 'updated_at'];
    }
}
