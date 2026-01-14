<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class AppointmentIntegration extends Model
{
    use HasFactory;
    use SoftDeletes;
    use SyncScopes;
    use TenantOwned;

    protected $table = 'appointment_integrations';

    protected $primaryKey = 'appointment_integration_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'appointment_integration_id';
    }

    public $timestamps = true;

    protected $fillable = ['business_id', 'business_unit_id', 'appointment_id', 'calendar_integration_id', 'external_event_id', 'created_by', 'updated_by', 'deleted_by'];

    protected $casts = ['created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];

    public function business()
    {
        return $this->belongsTo(\App\Models\Business::class, 'business_id', 'business_id');
    }

    public function businessUnit()
    {
        return $this->belongsTo(\App\Models\BusinessUnit::class, 'business_unit_id', 'business_unit_id');
    }

    public function appointment()
    {
        return $this->belongsTo(\App\Models\Appointment::class, 'appointment_id', 'appointment_id');
    }

    public function calendarIntegration()
    {
        return $this->belongsTo(\App\Models\CalendarIntegration::class, 'calendar_integration_id', 'calendar_integration_id');
    }
}
