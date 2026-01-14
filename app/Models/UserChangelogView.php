<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class UserChangelogView extends Model
{
    use HasFactory;
    use SoftDeletes;
    use SyncScopes;
    use TenantOwned;

    protected $table = 'user_changelog_views';

    protected $primaryKey = 'user_changelog_view_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'user_changelog_view_id';
    }

    public $timestamps = true;

    protected $fillable = ['user_id', 'business_id', 'version', 'viewed_at', 'is_opened', 'is_viewed', 'is_tested', 'is_readed', 'open_count', 'feedback'];

    protected $casts = [
        'viewed_at' => 'datetime',
        'is_opened' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'deleted_at' => 'datetime',
        'is_viewed' => 'boolean',
        'is_tested' => 'boolean',
        'is_readed' => 'boolean',
        'open_count' => 'integer',
        'feedback' => 'array',
    ];

    public function user()
    {
        return $this->belongsTo(\App\Models\User::class, 'user_id', 'id');
    }

    public function business()
    {
        return $this->belongsTo(\App\Models\Business::class, 'business_id', 'business_id');
    }
}
