<?php

namespace App\Observers;

use App\Models\Business;
use App\Models\BusinessUnit;
use Illuminate\Support\Facades\Log;

class BusinessObserver
{
    /**
     * Handle the Business "created" event.
     *
     * Cria uma BusinessUnit padrão "Unidade Principal" caso o Business
     * seja criado sem unidades (ex: via API direta, não pelo BusinessRegistrationService).
     */
    public function created(Business $business): void
    {
        $this->ensureDefaultBusinessUnit($business);
    }

    /**
     * Handle the Business "updated" event.
     */
    public function updated(Business $business): void
    {
        // Sem lógica adicional necessária
    }

    /**
     * Handle the Business "deleted" event.
     */
    public function deleted(Business $business): void
    {
        // Soft delete das unidades é tratado via cascade ou manualmente
    }

    /**
     * Garante que o Business tenha pelo menos uma BusinessUnit.
     */
    protected function ensureDefaultBusinessUnit(Business $business): void
    {
        // Verifica se já existe alguma unidade para este business
        $existingUnit = BusinessUnit::where('business_id', $business->business_id)->first();

        if ($existingUnit) {
            Log::debug("[BusinessObserver] Business {$business->business_id} already has a unit");
            return;
        }

        try {
            BusinessUnit::create([
                'business_id' => $business->business_id,
                'name' => 'Unidade Principal',
                'timezone' => 'America/Sao_Paulo',
                'currency' => 'BRL',
            ]);

            Log::info("[BusinessObserver] Created default BusinessUnit for business_id={$business->business_id}");
        } catch (\Throwable $e) {
            Log::error("[BusinessObserver] Failed to create default BusinessUnit: {$e->getMessage()}", [
                'business_id' => $business->business_id,
            ]);
        }
    }
}
