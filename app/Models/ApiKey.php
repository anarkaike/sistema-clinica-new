<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Crypt;

class ApiKey extends Model
{
    use HasFactory;
    use SoftDeletes;
    use SyncScopes;
    use TenantOwned;

    protected $table = 'api_keys';

    protected $primaryKey = 'api_key_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'api_key_id';
    }

    public $timestamps = true;

    protected $fillable = ['business_id', 'name', 'secret_hash', 'last_four', 'scopes', 'last_used_at', 'expires_at', 'revoked_at', 'created_by', 'updated_by'];

    protected $guarded = ['plain_secret'];

    protected $hidden = ['plain_secret'];

    protected $casts = ['scopes' => 'array', 'last_used_at' => 'datetime', 'expires_at' => 'datetime', 'revoked_at' => 'datetime', 'created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];

    public function business()
    {
        return $this->belongsTo(\App\Models\Business::class, 'business_id', 'business_id');
    }

    /**
     * Override performInsert to exclude plain_secret from being persisted
     */
    protected function performInsert(\Illuminate\Database\Eloquent\Builder $query)
    {
        // Remove plain_secret dos atributos antes do insert
        $attributes = $this->getAttributes();
        unset($attributes['plain_secret']);
        $this->setRawAttributes($attributes);

        return parent::performInsert($query);
    }

    /**
     * Override performUpdate to exclude plain_secret from being persisted
     */
    protected function performUpdate(\Illuminate\Database\Eloquent\Builder $query)
    {
        // Remove plain_secret dos atributos antes do update
        $attributes = $this->getAttributes();
        unset($attributes['plain_secret']);
        $this->setRawAttributes($attributes);

        return parent::performUpdate($query);
    }

    /**
     * Descriptografa e retorna a chave da API
     */
    public function getDecryptedSecretAttribute(): ?string
    {
        if (empty($this->secret_hash)) {
            return null;
        }

        try {
            return Crypt::decryptString($this->secret_hash);
        } catch (\Exception $e) {
            // Se não conseguir descriptografar (ex: chave antiga com bcrypt), retorna null
            return null;
        }
    }
}
