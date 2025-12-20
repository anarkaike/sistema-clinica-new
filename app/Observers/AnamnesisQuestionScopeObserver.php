<?php

namespace App\Observers;

use App\Models\AnamnesisQuestionScope;

class AnamnesisQuestionScopeObserver
{
    /**
     * Handle the AnamnesisQuestionScope "created" event.
     */
    public function created(AnamnesisQuestionScope $anamnesisQuestionScope): void
    {
        // Lógica adicional após criação se necessário
    }

    /**
     * Handle the AnamnesisQuestionScope "updated" event.
     */
    public function updated(AnamnesisQuestionScope $anamnesisQuestionScope): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the AnamnesisQuestionScope "deleted" event.
     */
    public function deleted(AnamnesisQuestionScope $anamnesisQuestionScope): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
