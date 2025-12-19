<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\SaleRequest;
use App\Models\Sale;

class SaleController extends ResourceController
{
    protected $model = Sale::class;

    protected $request = SaleRequest::class;

    public function __construct()
    {
        parent::__construct();
        $this->authorizeResource(Sale::class, 'sale');
    }

    public function searchableBy(): array
    {
        return ['status', 'notes'];
    }

    public function filterableBy(): array
    {
        return ['sale_id', 'business_id', 'business_unit_id', 'user_patient_id', 'status', 'created_at', 'updated_at'];
    }
}
