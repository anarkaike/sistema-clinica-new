<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Transaction extends Model
{
    use HasFactory;
    use SoftDeletes;
    use SyncScopes;
    use TenantOwned;

    protected $table = 'transactions';

    protected $primaryKey = 'transaction_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'transaction_id';
    }

    public $timestamps = true;

    protected $fillable = ['business_id', 'business_unit_id', 'sale_id', 'amount', 'payment_method', 'status_lookup_id', 'transaction_date', 'external_payment_id', 'payment_metadata', 'created_by', 'updated_by', 'deleted_by'];

    protected $casts = ['amount' => 'decimal:2', 'transaction_date' => 'datetime', 'payment_metadata' => 'array', 'created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];

    public function business()
    {
        return $this->belongsTo(\App\Models\Business::class, 'business_id', 'business_id');
    }

    public function businessUnit()
    {
        return $this->belongsTo(\App\Models\BusinessUnit::class, 'business_unit_id', 'business_unit_id');
    }

    public function sale()
    {
        return $this->belongsTo(\App\Models\Sale::class, 'sale_id', 'sale_id');
    }

    public function status()
    {
        return $this->belongsTo(\App\Models\Lookup::class, 'status_lookup_id', 'lookup_id');
    }
}
