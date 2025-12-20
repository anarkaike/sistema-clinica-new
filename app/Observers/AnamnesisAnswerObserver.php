<?php

namespace App\Observers;

use App\Models\AnamnesisAnswer;

class AnamnesisAnswerObserver
{
    /**
     * Handle the AnamnesisAnswer "created" event.
     */
    public function created(AnamnesisAnswer $anamnesisAnswer): void
    {
        // Lógica adicional após criação se necessário
    }

    /**
     * Handle the AnamnesisAnswer "updated" event.
     */
    public function updated(AnamnesisAnswer $anamnesisAnswer): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the AnamnesisAnswer "deleted" event.
     */
    public function deleted(AnamnesisAnswer $anamnesisAnswer): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
