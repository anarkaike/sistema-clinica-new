<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ApiKey extends Model
{
    use HasFactory;
    use SoftDeletes;
    use SyncScopes;
    use TenantOwned;

    protected $table = 'api_keys';

    protected $primaryKey = 'api_key_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public $timestamps = true;

    protected $fillable = ['business_id', 'name', 'secret_hash', 'last_four', 'scopes', 'last_used_at', 'expires_at', 'revoked_at', 'created_by', 'updated_by'];

    protected $casts = ['scopes' => 'array', 'last_used_at' => 'datetime', 'expires_at' => 'datetime', 'revoked_at' => 'datetime', 'created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];

    public function business()
    {
        return $this->belongsTo(\App\Models\Business::class, 'business_id', 'business_id');
    }
}
