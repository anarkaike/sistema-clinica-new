<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class NotificationSetting extends Model
{
    use HasFactory;
    use SoftDeletes;
    use SyncScopes;
    use TenantOwned;

    protected $table = 'notification_settings';

    protected $primaryKey = 'notification_setting_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'notification_setting_id';
    }

    public $timestamps = true;

    protected $fillable = ['business_unit_id', 'business_id', 'user_id', 'email_alerts', 'msg_alerts', 'appointment_reminders', 'marketing_emails', 'preferences'];

    protected $casts = [
        'email_alerts' => 'boolean',
        'msg_alerts' => 'boolean',
        'appointment_reminders' => 'boolean',
        'marketing_emails' => 'boolean',
        'preferences' => 'array',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'deleted_at' => 'datetime',
    ];

    public function businessUnit()
    {
        return $this->belongsTo(\App\Models\BusinessUnit::class, 'business_unit_id', 'business_unit_id');
    }

    public function business()
    {
        return $this->belongsTo(\App\Models\Business::class, 'business_id', 'business_id');
    }

    public function user()
    {
        return $this->belongsTo(\App\Models\User::class, 'user_id', 'id');
    }
}
