<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class CalendarIntegration extends Model
{
    use HasFactory;
    use SoftDeletes;
    use SyncScopes;
    use TenantOwned;

    protected $table = 'calendar_integrations';

    protected $primaryKey = 'calendar_integration_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'calendar_integration_id';
    }

    public $timestamps = true;

    protected $fillable = ['business_id', 'business_unit_id', 'user_id', 'integration_type', 'provider', 'access_token', 'refresh_token', 'token_expiry', 'calendar_id', 'last_sync_status', 'last_sync_error', 'is_active', 'created_by', 'updated_by', 'deleted_by'];

    protected $casts = ['token_expiry' => 'datetime', 'is_active' => 'boolean', 'created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];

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

    public function appointmentIntegrations()
    {
        return $this->hasMany(\App\Models\AppointmentIntegration::class, 'calendar_integration_id', 'calendar_integration_id');
    }
}
