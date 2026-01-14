<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class AnamnesisQuestion extends Model
{
    use HasFactory;
    use SoftDeletes;
    use SyncScopes;

    protected $table = 'anamnesis_questions';

    protected $primaryKey = 'anamnesis_question_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'anamnesis_question_id';
    }

    public $timestamps = true;

    protected $fillable = ['market_vertical_id', 'created_by_business_id', 'created_by_business_unit_id', 'question_text', 'question_type', 'options', 'display_order', 'is_required', 'is_active', 'created_by', 'updated_by', 'deleted_by'];

    protected $casts = ['options' => 'array', 'is_required' => 'boolean', 'is_active' => 'boolean', 'created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];

    public function marketVertical()
    {
        return $this->belongsTo(\App\Models\MarketVertical::class, 'market_vertical_id', 'market_vertical_id');
    }

    public function createdByBusiness()
    {
        return $this->belongsTo(\App\Models\Business::class, 'created_by_business_id', 'business_id');
    }

    public function createdByBusinessUnit()
    {
        return $this->belongsTo(\App\Models\BusinessUnit::class, 'created_by_business_unit_id', 'business_unit_id');
    }

    public function anamnesisQuestionScopes()
    {
        return $this->hasMany(\App\Models\AnamnesisQuestionScope::class, 'question_id', 'anamnesis_question_id');
    }

    public function anamnesisAnswers()
    {
        return $this->hasMany(\App\Models\AnamnesisAnswer::class, 'anamnesis_question_id', 'anamnesis_question_id');
    }
}
