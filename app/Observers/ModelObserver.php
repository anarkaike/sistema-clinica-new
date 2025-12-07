<?php

namespace App\Observers;

use App\Events\ModelChanged;
use Illuminate\Database\Eloquent\Model;

class ModelObserver
{
    public function created(Model $model): void
    {
        ModelChanged::dispatch(get_class($model), 'created', $model);
    }

    public function updated(Model $model): void
    {
        ModelChanged::dispatch(get_class($model), 'updated', $model);
    }

    public function deleted(Model $model): void
    {
        ModelChanged::dispatch(get_class($model), 'deleted', $model);
    }
}

