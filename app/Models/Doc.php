<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use App\Models\Traits\HasVisibility;
use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\MorphMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Doc extends Model
{
    use HasFactory;
    use HasVisibility;
    use SoftDeletes;
    use SyncScopes;
    use TenantOwned;

    protected $table = 'docs';

    protected $primaryKey = 'doc_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public $timestamps = true;

    protected $fillable = [
        'business_id',
        'business_unit_id',
        'market_vertical_id',
        'owner_id',
        'title',
        'content',
        'excerpt',
        'visibility_level',
        'public_token',
        'is_global',
        'created_by',
        'updated_by',
        'deleted_by',
    ];

    protected $casts = [
        'is_global' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'deleted_at' => 'datetime',
    ];

    public function business(): BelongsTo
    {
        return $this->belongsTo(\App\Models\Business::class, 'business_id', 'business_id');
    }

    public function businessUnit(): BelongsTo
    {
        return $this->belongsTo(\App\Models\BusinessUnit::class, 'business_unit_id', 'business_unit_id');
    }

    public function marketVertical(): BelongsTo
    {
        return $this->belongsTo(\App\Models\MarketVertical::class, 'market_vertical_id', 'market_vertical_id');
    }

    public function owner(): BelongsTo
    {
        return $this->belongsTo(\App\Models\User::class, 'owner_id', 'id');
    }

    /**
     * Usuários vinculados ao documento com seus papéis
     * Permite múltiplos papéis por usuário (um usuário pode ser Autor e Revisor, por exemplo)
     */
    public function users(): BelongsToMany
    {
        return $this->belongsToMany(\App\Models\User::class, 'doc_users', 'doc_id', 'user_id')
            ->using(\App\Models\DocUser::class)
            ->withPivot('doc_user_id', 'link_type_lookup_id', 'created_at', 'updated_at')
            ->withTimestamps();
    }

    /**
     * Taxonomias polimórficas do documento
     */
    public function taxonomies(): MorphMany
    {
        return $this->morphMany(\App\Models\Taxonomy::class, 'taxable');
    }

    public function getRouteKeyName(): string
    {
        return 'doc_id';
    }

    /**
     * Gera um token público único para o documento
     */
    public function generatePublicToken(): string
    {
        $token = bin2hex(random_bytes(32));
        $this->update(['public_token' => $token]);

        return $token;
    }

    /**
     * Verifica se o usuário tem permissão de edição
     * Baseado no link_type_lookup_id em doc_users
     */
    public function canBeEditedBy(int $userId): bool
    {
        $docUser = $this->users()
            ->where('user_id', $userId)
            ->first();

        if (! $docUser) {
            // Se não está vinculado, verifica se é o dono
            return $this->owner_id === $userId;
        }

        // Busca o lookup para verificar se é editor ou owner
        $lookup = \App\Models\Lookup::find($docUser->pivot->link_type_lookup_id);

        if (! $lookup) {
            return false;
        }

        // Valores esperados: 'editor', 'owner', 'author' (autor também pode editar)
        $editableRoles = ['editor', 'owner', 'author'];

        return in_array(strtolower($lookup->value), $editableRoles, true);
    }

    public function scopeSearch($query, ?string $term)
    {
        $t = trim((string) $term);
        if ($t === '') {
            return $query;
        }
        $pattern = "%{$t}%";

        return $query->where(function ($q) use ($pattern) {
            $q->whereRaw('docs.title ILIKE ?', [$pattern])
                ->orWhereRaw('docs.content ILIKE ?', [$pattern])
                ->orWhereRaw('docs.excerpt ILIKE ?', [$pattern]);
        });
    }
}
