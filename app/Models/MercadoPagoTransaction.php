<?php

namespace App\Models;

use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class MercadoPagoTransaction extends Model
{
    use HasFactory, SoftDeletes, TenantOwned;

    protected $table = 'mercadopago_transactions';
    protected $primaryKey = 'transaction_id';

    protected $fillable = [
        'business_id',
        'payment_id',
        'status',
        'status_detail',
        'amount',
        'net_amount',
        'fee_amount',
        'currency',
        'payment_method_id',
        'payment_type',
        'installments',
        'payer_email',
        'payer_name',
        'payer_document',
        'external_reference',
        'description',
        'webhook_data',
        'processed_at',
        'retry_count',
        'last_error',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'net_amount' => 'decimal:2',
        'fee_amount' => 'decimal:2',
        'installments' => 'integer',
        'retry_count' => 'integer',
        'webhook_data' => 'array',
        'processed_at' => 'datetime',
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
     * Verifica se o pagamento foi aprovado
     */
    public function isApproved(): bool
    {
        return $this->status === 'approved';
    }

    /**
     * Verifica se o pagamento está pendente
     */
    public function isPending(): bool
    {
        return $this->status === 'pending';
    }

    /**
     * Verifica se o pagamento foi rejeitado
     */
    public function isRejected(): bool
    {
        return in_array($this->status, ['rejected', 'cancelled']);
    }

    /**
     * Marca como processado
     */
    public function markAsProcessed(): void
    {
        $this->update(['processed_at' => now()]);
    }

    /**
     * Incrementa contador de retry
     */
    public function incrementRetry(string $error = null): void
    {
        $this->increment('retry_count');
        if ($error) {
            $this->update(['last_error' => $error]);
        }
    }
}
