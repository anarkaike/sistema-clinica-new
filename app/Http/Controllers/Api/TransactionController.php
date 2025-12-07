<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\Transaction;

class TransactionController extends Controller
{
    protected $model = Transaction::class;
}