<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use LaravelLang\Models\HasTranslations;

class Plan extends Model
{
    use HasFactory;
    use HasTranslations;

    protected $table = 'plans';

    protected $primaryKey = 'plan_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'plan_id';
    }

    public $timestamps = true;

    protected $fillable = ['name', 'description', 'price', 'billing_cycle', 'is_active', 'created_by', 'updated_by'];

    protected $casts = ['price' => 'decimal:2', 'is_active' => 'boolean', 'created_at' => 'datetime', 'updated_at' => 'datetime'];

    public function planModules()
    {
        return $this->hasMany(\App\Models\PlanModule::class, 'plan_id', 'plan_id');
    }

    public function modules()
    {
        return $this->belongsToMany(\App\Models\Module::class, 'plan_modules', 'plan_id', 'module_id');
    }

    public function businesses()
    {
        return $this->hasMany(\App\Models\Business::class, 'plan_id', 'plan_id');
    }

    public function marketVerticals()
    {
        return $this->belongsToMany(\App\Models\MarketVertical::class, 'businesses', 'plan_id', 'market_vertical_id');
    }
}
