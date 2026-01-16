<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Contracts\Auditable;

class Appointment extends Model implements Auditable
{
    use HasFactory;
    use SoftDeletes;
    use SyncScopes;
    use TenantOwned;
    use \OwenIt\Auditing\Auditable;

    /**
     * Atributos auditados para rastreamento de agendamentos
     * Rastreia mudanças em status, profissional e horários
     */
    protected $auditInclude = [
        'user_id',
        'status_lookup_id',
        'start_time',
        'end_time',
        'service_start_time',
        'service_end_time',
    ];

    protected $table = 'appointments';

    protected $primaryKey = 'appointment_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'appointment_id';
    }

    public $timestamps = true;

    protected $fillable = ['user_patient_id', 'business_id', 'business_unit_id', 'user_id', 'service_id', 'sale_item_id', 'start_time', 'end_time', 'service_start_time', 'service_end_time', 'status_lookup_id', 'source', 'notes_private', 'notes_public', 'created_by', 'updated_by', 'deleted_by'];

    protected $casts = ['start_time' => 'datetime', 'end_time' => 'datetime', 'service_start_time' => 'datetime', 'service_end_time' => 'datetime', 'created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];

    public function userPatient()
    {
        return $this->belongsTo(\App\Models\UserPatient::class, 'user_patient_id', 'user_patient_id');
    }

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

    public function service()
    {
        return $this->belongsTo(\App\Models\Service::class, 'service_id', 'service_id');
    }

    public function saleItem()
    {
        return $this->belongsTo(\App\Models\SaleItem::class, 'sale_item_id', 'sale_item_id');
    }

    public function patientFeedbacks()
    {
        return $this->hasMany(\App\Models\PatientFeedback::class, 'appointment_id', 'appointment_id');
    }

    public function appointmentIntegrations()
    {
        return $this->hasMany(\App\Models\AppointmentIntegration::class, 'appointment_id', 'appointment_id');
    }
}
