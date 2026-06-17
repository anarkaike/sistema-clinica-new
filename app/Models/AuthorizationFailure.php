<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AuthorizationFailure extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'ability',
        'model_class',
        'model_id',
        'reason',
        'ip_address',
        'user_agent',
        'context',
        'occurred_at',
    ];

    protected $casts = [
        'context' => 'json',
        'occurred_at' => 'datetime',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public static function recordFailure(
        User $user,
        string $ability,
        Model $model,
        string $reason,
        ?array $context = null,
    ): self {
        return self::create([
            'user_id' => $user->id,
            'ability' => $ability,
            'model_class' => $model::class,
            'model_id' => $model->getKey(),
            'reason' => $reason,
            'ip_address' => request()?->ip(),
            'user_agent' => request()?->userAgent(),
            'context' => $context,
            'occurred_at' => now(),
        ]);
    }
}
