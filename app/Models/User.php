<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens;
    use HasFactory;
    use Notifiable;
    use SoftDeletes;
    use SyncScopes;

    protected $table = 'users';

    protected $primaryKey = 'id';

    public $incrementing = true;

    protected $keyType = 'int';

    public $timestamps = true;

    protected $fillable = ['name', 'email', 'email_verified_at', 'password', 'remember_token', 'full_name', 'cpf', 'phone', 'birth_date', 'avatar_url', 'last_login_at', 'is_active', 'force_clear_cache', 'created_by', 'updated_by', 'auth_user_id', 'deleted_by'];

    protected $casts = ['email_verified_at' => 'datetime', 'created_at' => 'datetime', 'updated_at' => 'datetime', 'birth_date' => 'date', 'last_login_at' => 'datetime', 'is_active' => 'boolean', 'force_clear_cache' => 'boolean', 'deleted_at' => 'datetime'];

    protected $hidden = ['password', 'remember_token'];

    public function memberships()
    {
        return $this->hasMany(\App\Models\Membership::class, 'user_id', 'id');
    }

    public function userPatients()
    {
        return $this->hasMany(\App\Models\UserPatient::class, 'user_id', 'id');
    }

    public function userProfessionals()
    {
        return $this->hasMany(\App\Models\UserProfessional::class, 'user_id', 'id');
    }

    public function notificationSettings()
    {
        return $this->hasMany(\App\Models\NotificationSetting::class, 'user_id', 'id');
    }

    public function systemNotifications()
    {
        return $this->hasMany(\App\Models\SystemNotification::class, 'user_id', 'id');
    }

    public function userWorkSchedules()
    {
        return $this->hasMany(\App\Models\UserWorkSchedule::class, 'user_id', 'id');
    }

    public function professionalServices()
    {
        return $this->hasMany(\App\Models\ProfessionalService::class, 'user_id', 'id');
    }

    public function services()
    {
        return $this->belongsToMany(\App\Models\Service::class, 'professional_services', 'user_id', 'service_id');
    }

    public function scheduleOverrides()
    {
        return $this->hasMany(\App\Models\ScheduleOverride::class, 'user_id', 'id');
    }

    public function appointments()
    {
        return $this->hasMany(\App\Models\Appointment::class, 'user_id', 'id');
    }

    public function calendarIntegrations()
    {
        return $this->hasMany(\App\Models\CalendarIntegration::class, 'user_id', 'id');
    }

    public function scopeForBusiness($query, int $businessId)
    {
        return $query->whereHas('memberships', function ($q) use ($businessId) {
            $q->where('business_id', $businessId);
        });
    }

    public function scopeSearch($query, ?string $term)
    {
        $t = trim((string) $term);
        if ($t === '') {
            return $query;
        }
        $pattern = "%{$t}%";

        return $query->where(function ($q) use ($pattern) {
            $q->whereRaw('users.name ILIKE ?', [$pattern])
                ->orWhereRaw('users.email ILIKE ?', [$pattern])
                ->orWhereRaw('users.phone ILIKE ?', [$pattern])
                ->orWhereRaw('users.full_name ILIKE ?', [$pattern]);
        });
    }
}
