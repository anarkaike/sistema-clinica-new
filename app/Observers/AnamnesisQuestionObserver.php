<?php

namespace App\Observers;

use App\Models\AnamnesisQuestion;

class AnamnesisQuestionObserver
{
    /**
     * Handle the AnamnesisQuestion "created" event.
     */
    public function created(AnamnesisQuestion $anamnesisQuestion): void
    {
        // Lógica adicional após criação se necessário
    }

    /**
     * Handle the AnamnesisQuestion "updated" event.
     */
    public function updated(AnamnesisQuestion $anamnesisQuestion): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the AnamnesisQuestion "deleted" event.
     */
    public function deleted(AnamnesisQuestion $anamnesisQuestion): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
