<?php

namespace App\Models\Concerns;

trait SyncScopes
{
    public function scopeChangedSince($query, $since)
    {
        if (! $since) {
            return $query;
        }
        $table = $query->getModel()->getTable();

        return $query->where($table.'.updated_at', '>=', $since);
    }

    public function scopeExcludeIds($query, array $ids)
    {
        if (empty($ids)) {
            return $query;
        }
        $table = $query->getModel()->getTable();

        return $query->whereNotIn($table.'.'.$query->getModel()->getKeyName(), $ids);
    }

    public function scopeOnlyDeleted($query)
    {
        return $query->onlyTrashed();
    }
}
