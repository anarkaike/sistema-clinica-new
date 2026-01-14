<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class AnamnesisAnswer extends Model
{
    use HasFactory;
    use SoftDeletes;
    use SyncScopes;
    use TenantOwned;

    protected $table = 'anamnesis_answers';

    protected $primaryKey = 'anamnesis_answer_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'anamnesis_answer_id';
    }

    public $timestamps = true;

    protected $fillable = ['business_id', 'user_patient_id', 'anamnesis_question_id', 'answer_value', 'created_by', 'updated_by', 'deleted_by'];

    protected $casts = ['created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];

    public function business()
    {
        return $this->belongsTo(\App\Models\Business::class, 'business_id', 'business_id');
    }

    public function userPatient()
    {
        return $this->belongsTo(\App\Models\UserPatient::class, 'user_patient_id', 'user_patient_id');
    }

    public function anamnesisQuestion()
    {
        return $this->belongsTo(\App\Models\AnamnesisQuestion::class, 'anamnesis_question_id', 'anamnesis_question_id');
    }
}
