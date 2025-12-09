<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use App\Models\Traits\TenantOwned;


class Service extends Model
{
    use HasFactory;
    use SoftDeletes;
    use TenantOwned;


    protected $table = 'services';
    protected $primaryKey = 'service_id';
    public $incrementing = true;
    protected $keyType = 'int';
    public $timestamps = true;

    protected $fillable = ['business_id', 'business_unit_id', 'service_categorie_id', 'name', 'description', 'duration_minutes', 'price', 'price_promotional', 'min_sessions', 'max_sessions', 'session_frequency_notes', 'pre_service_recommendations', 'post_service_recommendations', 'is_active', 'is_package_only', 'created_by', 'updated_by', 'deleted_by'];
    protected $casts = ['price' => 'decimal:2', 'price_promotional' => 'decimal:2', 'is_active' => 'boolean', 'is_package_only' => 'boolean', 'created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];


    public function business()
    {
        return $this->belongsTo(\App\Models\Business::class, 'business_id', 'business_id');
    }

    public function businessUnit()
    {
        return $this->belongsTo(\App\Models\BusinessUnit::class, 'business_unit_id', 'business_unit_id');
    }

    public function serviceCategorie()
    {
        return $this->belongsTo(\App\Models\ServiceCategory::class, 'service_categorie_id', 'service_categorie_id');
    }

    public function servicePackageItems()
    {
        return $this->hasMany(\App\Models\ServicePackageItem::class, 'service_id', 'service_id');
    }

    public function servicePackages()
    {
        return $this->belongsToMany(\App\Models\ServicePackage::class, 'service_package_items', 'service_id', 'service_package_id');
    }

    public function saleItems()
    {
        return $this->hasMany(\App\Models\SaleItem::class, 'service_id', 'service_id');
    }

    public function professionalServices()
    {
        return $this->hasMany(\App\Models\ProfessionalService::class, 'service_id', 'service_id');
    }

    public function users()
    {
        return $this->belongsToMany(\App\Models\User::class, 'professional_services', 'service_id', 'user_id');
    }

    public function appointments()
    {
        return $this->hasMany(\App\Models\Appointment::class, 'service_id', 'service_id');
    }

    public function scopeForBusiness($query, int $businessId)
    {
        return $query->where('services.business_id', $businessId);
    }

    public function getRouteKeyName(): string
    {
        return 'service_id';
    }

    public function scopeSearch($query, ?string $term)
    {
        $t = trim((string) $term);
        if ($t === '') return $query;
        $pattern = "%{$t}%";
        return $query->where(function ($q) use ($pattern) {
            $q->whereRaw('services.name ILIKE ?', [$pattern])
              ->orWhereRaw('services.description ILIKE ?', [$pattern]);
        });
    }

    public function scopeChangedSince($query, $since)
    {
        if (!$since) return $query;
        return $query->where('services.updated_at', '>=', $since);
    }

    public function scopeExcludeIds($query, array $ids)
    {
        if (empty($ids)) return $query;
        return $query->whereNotIn('services.service_id', $ids);
    }

    public function scopeOnlyDeleted($query)
    {
        return $query->onlyTrashed();
    }

}
