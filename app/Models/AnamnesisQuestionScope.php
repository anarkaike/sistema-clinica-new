<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AnamnesisQuestionScope extends Model
{
    use HasFactory;
    use SyncScopes;
    use TenantOwned;

    protected $table = 'anamnesis_question_scopes';

    protected $primaryKey = 'scope_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'scope_id';
    }

    public $timestamps = true;

    protected $fillable = ['question_id', 'business_id', 'business_unit_id', 'question_text_custom', 'options_custom', 'is_required_custom', 'display_order', 'is_active', 'question_type_custom'];

    protected $casts = ['options_custom' => 'array', 'is_required_custom' => 'boolean', 'is_active' => 'boolean', 'created_at' => 'datetime', 'updated_at' => 'datetime'];

    public function question()
    {
        return $this->belongsTo(\App\Models\AnamnesisQuestion::class, 'question_id', 'anamnesis_question_id');
    }

    public function business()
    {
        return $this->belongsTo(\App\Models\Business::class, 'business_id', 'business_id');
    }

    public function businessUnit()
    {
        return $this->belongsTo(\App\Models\BusinessUnit::class, 'business_unit_id', 'business_unit_id');
    }
}
