<?php

namespace App\Models;

use App\Models\Concerns\HasAuditableScopes;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spiritix\LadaCache\Database\LadaCacheTrait;

abstract class AuditableModel extends BaseModel
{
    use HasAuditableScopes;
    use LadaCacheTrait;
    use SoftDeletes;
}
