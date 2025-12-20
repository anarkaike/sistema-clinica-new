<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\TransactionRequest;
use App\Models\Transaction;
use App\Repositories\Contracts\TransactionRepositoryInterface;

class TransactionController extends ResourceController
{
    public function __construct(
        protected TransactionRepositoryInterface $repository
    ) {
        parent::__construct();
        $this->authorizeResource(Transaction::class, 'transaction');
    }

    protected $model = Transaction::class;

    protected $request = TransactionRequest::class;

    public function searchableBy(): array
    {
        return ['payment_method', 'status'];
    }

    public function filterableBy(): array
    {
        return ['transaction_id', 'business_id', 'business_unit_id', 'sale_id', 'status', 'created_at', 'updated_at'];
    }
}
