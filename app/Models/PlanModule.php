<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use LaravelLang\Models\HasTranslations;

class PlanModule extends Model
{
    use HasFactory;
    use HasTranslations;

    protected $table = 'plan_modules';

    protected $primaryKey = 'plan_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public $timestamps = false;

    protected $fillable = ['module_id', 'created_by'];

    protected $casts = ['created_at' => 'datetime'];

    public function plan()
    {
        return $this->belongsTo(\App\Models\Plan::class, 'plan_id', 'plan_id');
    }

    public function module()
    {
        return $this->belongsTo(\App\Models\Module::class, 'module_id', 'module_id');
    }
}
