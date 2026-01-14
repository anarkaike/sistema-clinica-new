<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class SystemNotification extends Model
{
    use HasFactory;
    use SoftDeletes;
    use SyncScopes;
    use TenantOwned;

    protected $table = 'system_notifications';

    protected $primaryKey = 'notification_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'notification_id';
    }

    public $timestamps = true;

    protected $fillable = ['business_id', 'business_unit_id', 'user_id', 'title', 'message', 'type', 'status', 'status_lookup_id', 'category_lookup_id', 'subcategory_lookup_id', 'read_at', 'related_entity_type', 'related_entity_id'];

    protected $casts = ['read_at' => 'datetime', 'created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];

    public function business()
    {
        return $this->belongsTo(\App\Models\Business::class, 'business_id', 'business_id');
    }

    public function businessUnit()
    {
        return $this->belongsTo(\App\Models\BusinessUnit::class, 'business_unit_id', 'business_unit_id');
    }

    public function user()
    {
        return $this->belongsTo(\App\Models\User::class, 'user_id', 'id');
    }

    public function categoryLookup()
    {
        return $this->belongsTo(\App\Models\Lookup::class, 'category_lookup_id', 'lookup_id');
    }

    public function subcategoryLookup()
    {
        return $this->belongsTo(\App\Models\Lookup::class, 'subcategory_lookup_id', 'lookup_id');
    }

    public function getSubcategoryAttribute()
    {
        return $this->subcategoryLookup?->value ?? null;
    }
}
