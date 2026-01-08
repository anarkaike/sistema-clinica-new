<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BusinessIntegration extends Model
{
    protected $table = 'business_integrations';

    protected $fillable = [
        'business_id',
        'provider',
        'status',
        'credentials',
        'settings',
        'webhook_url',
    ];

    protected $casts = [
        'credentials' => 'array',
        'settings' => 'array',
    ];

    protected $hidden = [
        'credentials',
    ];

    public function business(): BelongsTo
    {
        return $this->belongsTo(Business::class, 'business_id', 'business_id');
    }

    public function scopeProvider($query, string $provider)
    {
        return $query->where('provider', $provider);
    }

    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    public function scopeForBusiness($query, int $businessId)
    {
        return $query->where('business_id', $businessId);
    }

    public function getCredential(string $key, $default = null)
    {
        return $this->credentials[$key] ?? $default;
    }

    public function getSetting(string $key, $default = null)
    {
        return $this->settings[$key] ?? $default;
    }

    public function isActive(): bool
    {
        return $this->status === 'active';
    }
}
