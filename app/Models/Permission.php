<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Permission extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'permissions';

    protected $primaryKey = 'permission_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'permission_id';
    }

    public $timestamps = true;

    protected $fillable = ['permission_name', 'slug', 'description'];

    protected $casts = ['created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];

    public function rolePermissions()
    {
        return $this->hasMany(\App\Models\RolePermission::class, 'permission_id', 'permission_id');
    }

    public function roles()
    {
        return $this->belongsToMany(\App\Models\Role::class, 'role_permissions', 'permission_id', 'role_id');
    }
}
