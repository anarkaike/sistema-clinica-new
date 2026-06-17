<?php

namespace App\Models\Concerns;

trait HasAuditableScopes
{
    public function scopeNotDeleted($query)
    {
        return $query->whereNull($this->getTable().'.deleted_at');
    }

    public function scopeActive($query)
    {
        return $this->scopeNotDeleted($query);
    }

    public function scopeDeleted($query)
    {
        return $query->whereNotNull($this->getTable().'.deleted_at');
    }
}
