<?php

namespace App\Support;

use Illuminate\Database\Eloquent\Builder;

class SearchBuilder
{
    public static function applyLike(Builder $query, array $columns, string $term): Builder
    {
        $t = strtolower($term);

        return $query->where(function ($q) use ($columns, $t) {
            foreach ($columns as $col) {
                $q->orWhereRaw('LOWER('.$col.') LIKE ?', ['%'.$t.'%']);
            }
        });
    }
}
