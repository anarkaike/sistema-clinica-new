<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Contracts\Auditable;

class Sale extends Model implements Auditable
{
    use HasFactory;
    use SoftDeletes;
    use SyncScopes;
    use TenantOwned;
    use \OwenIt\Auditing\Auditable;

    /**
     * Atributos auditados para compliance financeiro
     * Rastreia mudanças em valores e status de vendas
     */
    protected $auditInclude = [
        'total_amount',
        'discount_amount',
        'final_amount',
        'status_lookup_id',
    ];

    protected $table = 'sales';

    protected $primaryKey = 'sale_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public $timestamps = true;

    protected $fillable = ['business_id', 'business_unit_id', 'user_patient_id', 'total_amount', 'discount_amount', 'final_amount', 'status_lookup_id', 'notes', 'created_by', 'updated_by', 'deleted_by'];

    protected $casts = ['total_amount' => 'decimal:2', 'discount_amount' => 'decimal:2', 'final_amount' => 'decimal:2', 'created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];

    public function getRouteKeyName(): string
    {
        return 'sale_id';
    }

    public function business()
    {
        return $this->belongsTo(\App\Models\Business::class, 'business_id', 'business_id');
    }

    public function businessUnit()
    {
        return $this->belongsTo(\App\Models\BusinessUnit::class, 'business_unit_id', 'business_unit_id');
    }

    public function userPatient()
    {
        return $this->belongsTo(\App\Models\UserPatient::class, 'user_patient_id', 'user_patient_id');
    }

    public function saleItems()
    {
        return $this->hasMany(\App\Models\SaleItem::class, 'sale_id', 'sale_id');
    }

    public function transactions()
    {
        return $this->hasMany(\App\Models\Transaction::class, 'sale_id', 'sale_id');
    }
}
