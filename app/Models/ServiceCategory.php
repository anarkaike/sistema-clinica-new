<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use LaravelLang\Models\HasTranslations;

class ServiceCategory extends Model
{
    use HasFactory;
    use HasTranslations;
    use SoftDeletes;
    use SyncScopes;
    use TenantOwned;

    protected $table = 'service_categories';

    protected $primaryKey = 'service_categorie_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public $timestamps = true;

    protected $fillable = ['market_vertical_id', 'business_id', 'business_unit_id', 'name', 'image', 'color', 'icon', 'is_active', 'created_by', 'updated_by', 'deleted_by'];

    protected $casts = ['is_active' => 'boolean', 'created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];

    protected $with = ['translations'];

    public array $translatable = ['name', 'description'];

    public function translations()
    {
        return $this->hasMany(\App\Models\ServiceCategoryTranslation::class, 'service_categorie_id', 'service_categorie_id');
    }

    public function translations()
    {
        return $this->hasMany(\App\Models\ServiceCategoryTranslation::class, 'item_id', 'service_categorie_id');
    }

    public function marketVertical()
    {
        return $this->belongsTo(\App\Models\MarketVertical::class, 'market_vertical_id', 'market_vertical_id');
    }

    public function business()
    {
        return $this->belongsTo(\App\Models\Business::class, 'business_id', 'business_id');
    }

    public function businessUnit()
    {
        return $this->belongsTo(\App\Models\BusinessUnit::class, 'business_unit_id', 'business_unit_id');
    }

    public function services()
    {
        return $this->hasMany(\App\Models\Service::class, 'service_categorie_id', 'service_categorie_id');
    }
}
