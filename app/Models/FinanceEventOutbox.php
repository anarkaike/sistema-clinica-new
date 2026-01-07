<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Builder;

class FinanceEventOutbox extends Model
{
    use HasFactory;

    protected $table = 'finance_event_outbox';

    protected $fillable = [
        'event_type',
        'payload',
        'status',
        'correlation_id',
        'available_at',
        'processed_at',
        'last_error',
    ];

    protected $casts = [
        'payload' => 'array',
        'available_at' => 'datetime',
        'processed_at' => 'datetime',
    ];

    public function scopeReady(Builder $query): Builder
    {
        return $query
            ->whereIn('status', ['pending', 'failed'])
            ->where(function (Builder $builder) {
                $builder->whereNull('available_at')
                    ->orWhere('available_at', '<=', now());
            });
    }
}
