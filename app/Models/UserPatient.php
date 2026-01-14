<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class UserPatient extends Model
{
    use HasFactory;
    use SoftDeletes;
    use SyncScopes;

    protected $table = 'user_patients';

    protected $primaryKey = 'user_patient_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'user_patient_id';
    }

    public $timestamps = true;

    protected $fillable = ['user_id', 'emergency_contact_name', 'emergency_contact_phone', 'notes_private', 'notes_public', 'origin', 'address_street', 'address_number', 'address_complement', 'address_neighborhood', 'address_city', 'address_state', 'address_zip_code'];

    protected $casts = ['created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];

    public function user()
    {
        return $this->belongsTo(\App\Models\User::class, 'user_id', 'id');
    }

    public function sales()
    {
        return $this->hasMany(\App\Models\Sale::class, 'user_patient_id', 'user_patient_id');
    }

    public function appointments()
    {
        return $this->hasMany(\App\Models\Appointment::class, 'user_patient_id', 'user_patient_id');
    }

    public function anamnesisAnswers()
    {
        return $this->hasMany(\App\Models\AnamnesisAnswer::class, 'user_patient_id', 'user_patient_id');
    }

    public function patientFeedbacks()
    {
        return $this->hasMany(\App\Models\PatientFeedback::class, 'user_patient_id', 'user_patient_id');
    }
}
