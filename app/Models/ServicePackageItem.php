<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ServicePackageItem extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'service_package_items';

    protected $primaryKey = 'service_package_item_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public $timestamps = true;

    protected $fillable = ['service_package_id', 'service_id', 'quantity', 'unit_price', 'discount_amount', 'total_price', 'created_by', 'updated_by', 'deleted_by'];

    protected $casts = ['unit_price' => 'decimal:2', 'discount_amount' => 'decimal:2', 'total_price' => 'decimal:2', 'created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];

    public function servicePackage()
    {
        return $this->belongsTo(\App\Models\ServicePackage::class, 'service_package_id', 'service_package_id');
    }

    public function service()
    {
        return $this->belongsTo(\App\Models\Service::class, 'service_id', 'service_id');
    }
}
