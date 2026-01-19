<?php

namespace App\Models;

use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class MercadoPagoSubscription extends Model
{
    use HasFactory, SoftDeletes, TenantOwned;

    protected $table = 'mercadopago_subscriptions';
    protected $primaryKey = 'subscription_id';

    protected $fillable = [
        'business_id',
        'preapproval_id',
        'status',
        'reason',
        'plan_id',
        'amount',
        'currency',
        'frequency',
        'frequency_type',
        'start_date',
        'end_date',
        'next_payment_date',
        'payer_email',
        'payer_name',
        'external_reference',
        'webhook_data',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'frequency_type' => 'integer',
        'webhook_data' => 'array',
        'start_date' => 'datetime',
        'end_date' => 'datetime',
        'next_payment_date' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'deleted_at' => 'datetime',
    ];

    /**
     * Relacionamento com Business
     */
    public function business(): BelongsTo
    {
        return $this->belongsTo(Business::class, 'business_id', 'business_id');
    }

    /**
     * Verifica se a assinatura está ativa
     */
    public function isActive(): bool
    {
        return $this->status === 'authorized';
    }

    /**
     * Verifica se a assinatura está pausada
     */
    public function isPaused(): bool
    {
        return $this->status === 'paused';
    }

    /**
     * Verifica se a assinatura foi cancelada
     */
    public function isCancelled(): bool
    {
        return $this->status === 'cancelled';
    }
}
