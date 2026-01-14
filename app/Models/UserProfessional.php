<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class UserProfessional extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'user_professionals';

    protected $primaryKey = 'user_professional_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'user_professional_id';
    }

    public $timestamps = true;

    protected $fillable = ['user_id', 'bio', 'specialization', 'license_number'];

    protected $casts = ['created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];

    public function user()
    {
        return $this->belongsTo(\App\Models\User::class, 'user_id', 'id');
    }
}
