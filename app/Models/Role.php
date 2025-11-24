<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Role extends Model
{
    use HasFactory;

    protected $table = 'roles';
    protected $primaryKey = 'role_id';
    public $incrementing = true;
    protected $keyType = 'int';

    protected $fillable = [
        'role_name',
        'slug',
        'description',
    ];

    public function memberships()
    {
        return $this->hasMany(Membership::class, 'role_id', 'role_id');
    }
}