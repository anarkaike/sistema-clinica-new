<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BusinessUnit extends Model
{
    use HasFactory;

    protected $table = 'business_units';
    protected $primaryKey = 'business_unit_id';
    public $incrementing = true;
    protected $keyType = 'int';

    protected $fillable = [
        'business_id',
        'name',
        'email',
        'phone',
        'address',
        'timezone',
        'opening_time',
        'closing_time',
        'currency',
        'tax_rate',
    ];

    public function business()
    {
        return $this->belongsTo(Business::class, 'business_id', 'business_id');
    }

    public function memberships()
    {
        return $this->hasMany(Membership::class, 'business_unit_id', 'business_unit_id');
    }
}