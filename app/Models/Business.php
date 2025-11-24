<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Business extends Model
{
    use HasFactory;

    protected $table = 'businesses';
    protected $primaryKey = 'business_id';
    public $incrementing = true;
    protected $keyType = 'int';

    protected $fillable = [
        'market_vertical_id',
        'name',
        'plan_id',
        'domain',
        'slug',
        'colors',
        'images',
    ];

    protected $casts = [
        'colors' => 'array',
        'images' => 'array',
    ];

    public function units()
    {
        return $this->hasMany(BusinessUnit::class, 'business_id', 'business_id');
    }

    public function memberships()
    {
        return $this->hasMany(Membership::class, 'business_id', 'business_id');
    }
}