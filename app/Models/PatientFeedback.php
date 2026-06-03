<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class PatientFeedback extends Model
{
    use HasFactory;
    use SoftDeletes;
    use SyncScopes;
    use TenantOwned;

    protected $table = 'patient_feedbacks';

    protected $primaryKey = 'patient_feedback_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'patient_feedback_id';
    }

    public $timestamps = true;

    protected $fillable = ['business_id', 'business_unit_id', 'appointment_id', 'user_patient_id', 'rating', 'nps_score', 'comment', 'is_complaint', 'created_by', 'updated_by', 'deleted_by'];

    protected $casts = ['rating' => 'integer', 'nps_score' => 'integer', 'is_complaint' => 'boolean', 'created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];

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

    public function userPatient()
    {
        return $this->belongsTo(\App\Models\UserPatient::class, 'user_patient_id', 'user_patient_id');
    }
}
