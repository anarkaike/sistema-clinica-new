<?php

namespace App\Observers;

use App\Models\Product;

class ProductObserver
{
    public function creating(Product $model): void
    {
        if (blank($model->created_by) && auth()->check()) {
            $model->created_by = auth()->id();
        }
    }

    public function updating(Product $model): void
    {
        if (auth()->check()) {
            $model->updated_by = auth()->id();
        }
    }

    public function deleting(Product $model): void
    {
        if (auth()->check()) {
            $model->deleted_by = auth()->id();
        }
    }
}
