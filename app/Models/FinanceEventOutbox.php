<?php

namespace App\Models;

use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;
use Throwable;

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

    public function markProcessing(): bool
    {
        return $this->newQuery()
            ->whereKey($this->getKey())
            ->whereIn('status', ['pending', 'failed'])
            ->update([
                'status' => 'processing',
                'last_error' => null,
            ]) === 1;
    }

    public function markProcessed(?CarbonInterface $processedAt = null): void
    {
        $this->forceFill([
            'status' => 'processed',
            'processed_at' => $processedAt ?? now(),
            'last_error' => null,
        ])->save();
    }

    public function markFailed(Throwable $throwable, ?CarbonInterface $nextAttemptAt = null): void
    {
        $this->forceFill([
            'status' => 'failed',
            'last_error' => Str::limit($throwable->getMessage(), 2000),
            'available_at' => $nextAttemptAt ?? now()->addMinutes(1),
        ])->save();
    }
}
