<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Lookup extends Model
{
    use HasFactory;

    protected $table = 'lookups';

    protected $primaryKey = 'lookup_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'lookup_id';
    }

    public $timestamps = true;

    protected $fillable = ['type', 'value', 'label', 'display_order', 'is_active', 'metadata', 'color_hex'];

    protected $casts = ['is_active' => 'boolean', 'metadata' => 'array', 'created_at' => 'datetime', 'updated_at' => 'datetime'];

    public function systemNotifications()
    {
        return $this->hasMany(\App\Models\SystemNotification::class, 'category_lookup_id', 'lookup_id');
    }

    public function systemNotificationsList()
    {
        return $this->hasMany(\App\Models\SystemNotification::class, 'subcategory_lookup_id', 'lookup_id');
    }
}
