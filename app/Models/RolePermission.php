<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RolePermission extends Model
{
    use HasFactory;

    protected $table = 'role_permissions';

    protected $primaryKey = 'role_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public $timestamps = true;

    protected $fillable = ['role_id', 'permission_id'];

    protected $casts = ['created_at' => 'datetime', 'updated_at' => 'datetime'];

    public function role()
    {
        return $this->belongsTo(\App\Models\Role::class, 'role_id', 'role_id');
    }

    public function permission()
    {
        return $this->belongsTo(\App\Models\Permission::class, 'permission_id', 'permission_id');
    }
}
