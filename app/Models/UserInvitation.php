<?php

namespace App\Models;

use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;

class UserInvitation extends Model
{
    use HasFactory;
    use TenantOwned;

    protected $table = 'user_invitations';

    protected $primaryKey = 'invitation_id';

    protected $fillable = [
        'business_id',
        'business_unit_id',
        'role_id',
        'email',
        'token',
        'status',
        'expires_at',
        'accepted_at',
        'invited_by',
    ];

    protected $hidden = ['token'];

    protected function casts(): array
    {
        return [
            'expires_at' => 'datetime',
            'accepted_at' => 'datetime',
        ];
    }

    public function business(): BelongsTo
    {
        return $this->belongsTo(Business::class, 'business_id', 'business_id');
    }

    public function role(): BelongsTo
    {
        return $this->belongsTo(Role::class, 'role_id', 'role_id');
    }

    public function inviter(): BelongsTo
    {
        return $this->belongsTo(User::class, 'invited_by', 'id');
    }

    /**
     * Gera um token de uso único: retorna o valor em claro (para o link) e
     * persiste apenas o hash sha256 na coluna `token`.
     *
     * @return array{0:string,1:string} [plainToken, hashedToken]
     */
    public static function generateToken(): array
    {
        $plain = Str::random(48);

        return [$plain, hash('sha256', $plain)];
    }

    public static function hashToken(string $plain): string
    {
        return hash('sha256', $plain);
    }

    public function isExpired(): bool
    {
        return $this->expires_at !== null && $this->expires_at->isPast();
    }

    public function isPending(): bool
    {
        return $this->status === 'pending' && ! $this->isExpired();
    }

    public function markAccepted(?Carbon $at = null): void
    {
        $this->forceFill([
            'status' => 'accepted',
            'accepted_at' => $at ?? now(),
        ])->save();
    }

    public function scopePending(Builder $query): Builder
    {
        return $query->where('status', 'pending');
    }
}
