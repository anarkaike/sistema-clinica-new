<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Facades\Hash;
use Laravel\Sanctum\HasApiTokens;
use OwenIt\Auditing\Contracts\Auditable;
use Spiritix\LadaCache\Database\LadaCacheTrait;

class User extends Authenticatable implements Auditable
{
    use HasApiTokens;
    use HasFactory;
    use LadaCacheTrait;
    use Notifiable;
    use SoftDeletes;
    use SyncScopes;
    use TenantOwned;
    use \OwenIt\Auditing\Auditable;

    /**
     * Atributos auditados para compliance LGPD
     * Rastreia mudanças em dados sensíveis de usuários
     */
    protected $auditInclude = [
        'name',
        'email',
        'cpf',
        'phone',
        'is_active',
    ];

    /**
     * Exclui campos sensíveis do audit
     */
    protected $auditExclude = [
        'password',
        'remember_token',
    ];

    protected $table = 'users';

    protected $primaryKey = 'id';

    public $incrementing = true;

    protected $keyType = 'int';

    public $timestamps = true;

    protected $fillable = ['name', 'email', 'email_verified_at', 'password', 'remember_token', 'full_name', 'cpf', 'phone', 'birth_date', 'avatar_url', 'last_login_at', 'is_active', 'force_clear_cache', 'created_by', 'updated_by', 'auth_user_id', 'deleted_by', 'business_id'];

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

    /**
     * Alias for userWorkSchedules to support API payloads with key 'work_schedules'
     * preventing 'undefined method' errors in Orion/automatic syncing.
     */
    public function workSchedules()
    {
        return $this->userWorkSchedules();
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

    /**
     * Documentos onde o usuário é o dono
     */
    public function ownedDocs()
    {
        return $this->hasMany(\App\Models\Doc::class, 'owner_id', 'id');
    }

    /**
     * Documentos vinculados ao usuário (com papéis via doc_users)
     */
    public function docs()
    {
        return $this->belongsToMany(\App\Models\Doc::class, 'doc_users', 'user_id', 'doc_id')
            ->withPivot('link_type_lookup_id', 'created_at', 'updated_at')
            ->withTimestamps();
    }

    public function scopeForBusiness($query, int $businessId)
    {
        return $query->whereHas('memberships', function ($q) use ($businessId) {
            $q->where('business_id', $businessId);
        });
    }

    public function scopeForBusinessUnit($query, int $businessUnitId)
    {
        return $query->whereHas('memberships', function ($q) use ($businessUnitId) {
            $q->where('business_unit_id', $businessUnitId);
        });
    }

    public function scopeWithRole($query, $role)
    {
        return $query->whereHas('memberships', function ($q) use ($role) {
            if (is_numeric($role)) {
                $q->where('role_id', $role);
            } else {
                $q->whereHas('role', function ($roleQuery) use ($role) {
                    $roleQuery->where('slug', $role);
                });
            }
        });
    }

    /**
     * Obtém a membership do usuário para um business específico
     */
    public function membershipForBusiness(int $businessId): ?\App\Models\Membership
    {
        return $this->memberships()
            ->where('business_id', $businessId)
            ->whereNull('deleted_at')
            ->with(['role', 'businessUnit'])
            ->first();
    }

    /**
     * Obtém o role do usuário em um business específico
     */
    public function roleInBusiness(int $businessId): ?\App\Models\Role
    {
        $membership = $this->membershipForBusiness($businessId);

        return $membership?->role;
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

    /**
     * Mutator para fazer hash da senha automaticamente
     * Só faz hash se o valor não estiver vazio e não for já um hash
     */
    public function setPasswordAttribute($value): void
    {
        if ($value && ! empty(trim((string) $value))) {
            // Verifica se já é um hash (começa com $2y$ ou $2a$ ou $2b$ - bcrypt)
            // ou se tem mais de 60 caracteres (tamanho típico de hash)
            if (! preg_match('/^\$2[ayb]\$/', $value) && strlen($value) < 60) {
                $this->attributes['password'] = Hash::make($value);
            } else {
                // Se já é um hash, mantém como está
                $this->attributes['password'] = $value;
            }
        }
    }
}
