<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\Transaction;
use App\Http\Requests\TransactionRequest;
 

class TransactionController extends ResourceController
{
    protected $model = Transaction::class;
    protected $request = TransactionRequest::class;

    public function __construct()
    {
        $this->authorizeResource(Transaction::class, 'transaction');
    }

    public function searchableBy(): array
    {
        return ['payment_method','status'];
    }

    public function filterableBy(): array
    {
        return ['transaction_id','business_id','business_unit_id','sale_id','status','created_at','updated_at'];
    }
}
