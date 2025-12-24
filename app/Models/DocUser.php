<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\Pivot;

class DocUser extends Pivot
{
    use HasFactory;

    protected $table = 'doc_users';

    protected $primaryKey = 'doc_user_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public $timestamps = true;

    protected $fillable = [
        'doc_id',
        'user_id',
        'link_type_lookup_id',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function doc(): BelongsTo
    {
        return $this->belongsTo(\App\Models\Doc::class, 'doc_id', 'doc_id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(\App\Models\User::class, 'user_id', 'id');
    }

    public function linkType(): BelongsTo
    {
        return $this->belongsTo(\App\Models\Lookup::class, 'link_type_lookup_id', 'lookup_id');
    }

    public function getRouteKeyName(): string
    {
        return 'doc_user_id';
    }
}
