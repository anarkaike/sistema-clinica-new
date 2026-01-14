<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Role extends Model
{
    use HasFactory;
    use SoftDeletes;
    use SyncScopes;

    protected $table = 'roles';

    protected $primaryKey = 'role_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'role_id';
    }

    public $timestamps = true;

    protected $fillable = ['role_name', 'slug', 'description', 'is_admin_saas'];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'deleted_at' => 'datetime',
        'is_admin_saas' => 'boolean',
    ];

    public function rolePermissions()
    {
        return $this->hasMany(\App\Models\RolePermission::class, 'role_id', 'role_id');
    }

    public function permissions()
    {
        return $this->belongsToMany(\App\Models\Permission::class, 'role_permissions', 'role_id', 'permission_id');
    }

    public function memberships()
    {
        return $this->hasMany(\App\Models\Membership::class, 'role_id', 'role_id');
    }
}
