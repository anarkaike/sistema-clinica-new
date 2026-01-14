<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Module extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'modules';

    protected $primaryKey = 'module_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'module_id';
    }

    public $timestamps = true;

    protected $fillable = ['module_name', 'module_key', 'description', 'created_by', 'updated_by', 'deleted_by'];

    protected $casts = ['created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];

    public function planModules()
    {
        return $this->hasMany(\App\Models\PlanModule::class, 'module_id', 'module_id');
    }

    public function plans()
    {
        return $this->belongsToMany(\App\Models\Plan::class, 'plan_modules', 'module_id', 'plan_id');
    }
}
