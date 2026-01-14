<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use LaravelLang\Models\HasTranslations;

class MarketVertical extends Model
{
    use HasFactory;
    use HasTranslations;
    use SoftDeletes;

    protected $table = 'market_verticals';

    protected $primaryKey = 'market_vertical_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'market_vertical_id';
    }

    public $timestamps = true;

    protected $fillable = ['name', 'key', 'is_active', 'created_by', 'updated_by', 'deleted_by'];

    protected $casts = ['is_active' => 'boolean', 'created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];

    public function serviceCategories()
    {
        return $this->hasMany(\App\Models\ServiceCategory::class, 'market_vertical_id', 'market_vertical_id');
    }

    public function anamnesisQuestions()
    {
        return $this->hasMany(\App\Models\AnamnesisQuestion::class, 'market_vertical_id', 'market_vertical_id');
    }

    public function businesses()
    {
        return $this->hasMany(\App\Models\Business::class, 'market_vertical_id', 'market_vertical_id');
    }

    public function plans()
    {
        return $this->belongsToMany(\App\Models\Plan::class, 'businesses', 'market_vertical_id', 'plan_id');
    }
}
