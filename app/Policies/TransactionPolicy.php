<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Transaction;
use App\Policies\Concerns\EnforcesTenantOwnership;

class TransactionPolicy
{
    use EnforcesTenantOwnership;
}
