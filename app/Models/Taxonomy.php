<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\MorphTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class Taxonomy extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'taxonomies';

    protected $primaryKey = 'taxonomy_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public $timestamps = true;

    protected $fillable = [
        'taxable_type',
        'taxable_id',
        'market_vertical_id',
        'name',
        'slug',
        'description',
        'type',
        'parent_id',
        'display_order',
        'is_global',
        'created_by',
        'updated_by',
        'deleted_by',
    ];

    protected $casts = [
        'is_global' => 'boolean',
        'display_order' => 'integer',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'deleted_at' => 'datetime',
    ];

    /**
     * Relacionamento polimórfico: o modelo que possui esta taxonomia
     */
    public function taxable(): MorphTo
    {
        return $this->morphTo();
    }

    public function marketVertical(): BelongsTo
    {
        return $this->belongsTo(\App\Models\MarketVertical::class, 'market_vertical_id', 'market_vertical_id');
    }

    /**
     * Taxonomia pai (para hierarquias)
     */
    public function parent(): BelongsTo
    {
        return $this->belongsTo(\App\Models\Taxonomy::class, 'parent_id', 'taxonomy_id');
    }

    /**
     * Taxonomias filhas
     */
    public function children(): HasMany
    {
        return $this->hasMany(\App\Models\Taxonomy::class, 'parent_id', 'taxonomy_id');
    }

    public function getRouteKeyName(): string
    {
        return 'taxonomy_id';
    }

    /**
     * Scope para filtrar por tipo
     */
    public function scopeOfType($query, string $type)
    {
        return $query->where('type', $type);
    }

    /**
     * Scope para taxonomias globais
     */
    public function scopeGlobal($query)
    {
        return $query->where('is_global', true);
    }

    /**
     * Scope para taxonomias de um market_vertical
     */
    public function scopeForMarketVertical($query, ?int $marketVerticalId)
    {
        if (! $marketVerticalId) {
            return $query->whereNull('market_vertical_id');
        }

        return $query->where(function ($q) use ($marketVerticalId) {
            $q->where('market_vertical_id', $marketVerticalId)
                ->orWhereNull('market_vertical_id')
                ->orWhere('is_global', true);
        });
    }
}
