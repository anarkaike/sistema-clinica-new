<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ServicePackage extends Model
{
    use HasFactory;
    use SoftDeletes;
    use TenantOwned;
    use SyncScopes;

    protected $table = 'service_packages';

    protected $primaryKey = 'service_package_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'service_package_id';
    }

    public $timestamps = true;

    protected $fillable = ['business_id', 'business_unit_id', 'name', 'description', 'total_price', 'discount_amount', 'is_active', 'created_by', 'updated_by', 'deleted_by'];

    protected $casts = ['total_price' => 'decimal:2', 'discount_amount' => 'decimal:2', 'is_active' => 'boolean', 'created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];

    public function business()
    {
        return $this->belongsTo(\App\Models\Business::class, 'business_id', 'business_id');
    }

    public function businessUnit()
    {
        return $this->belongsTo(\App\Models\BusinessUnit::class, 'business_unit_id', 'business_unit_id');
    }

    public function servicePackageItems()
    {
        return $this->hasMany(\App\Models\ServicePackageItem::class, 'service_package_id', 'service_package_id');
    }

    public function services()
    {
        return $this->belongsToMany(\App\Models\Service::class, 'service_package_items', 'service_package_id', 'service_id');
    }
}
