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
}
