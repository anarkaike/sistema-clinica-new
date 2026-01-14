<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ScheduleOverride extends Model
{
    use HasFactory;
    use SyncScopes;
    use TenantOwned;

    protected $table = 'schedule_overrides';

    protected $primaryKey = 'schedule_override_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'schedule_override_id';
    }

    public $timestamps = true;

    protected $fillable = ['business_id', 'business_unit_id', 'user_id', 'start_time', 'end_time', 'reason', 'notes', 'created_by', 'updated_by'];

    protected $casts = ['start_time' => 'datetime', 'end_time' => 'datetime', 'created_at' => 'datetime', 'updated_at' => 'datetime'];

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
}
