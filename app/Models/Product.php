<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Product extends Model
{
    use HasFactory;
    use TenantOwned;
    use SoftDeletes;
    use SyncScopes;

    protected $table = 'products';

    protected $primaryKey = 'product_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'product_id';
    }

    public $timestamps = true;

    protected $fillable = [
        'business_id',
        'name',
        'sku',
        'description',
        'price',
        'is_active',
        'created_by',
        'updated_by',
        'deleted_by',

    ];

    protected $casts = [
        'price' => 'decimal:2',
        'is_active' => 'boolean',

    ];


    public function business()
    {
        return $this->belongsTo(App\Models\Business::class, 'business_id', 'business_id');
    }

}
