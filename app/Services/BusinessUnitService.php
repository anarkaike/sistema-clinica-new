<?php

namespace App\Services;

use App\Models\BusinessUnit;
use App\Repositories\Contracts\BusinessUnitRepositoryInterface;

class BusinessUnitService
{
    public function __construct(
        protected BusinessUnitRepositoryInterface $repository
    ) {
    }

    /**
     * Atualiza BusinessUnit e seus horários de funcionamento
     */
    public function updateWithHours(BusinessUnit $unit, array $data, ?array $hours = null): BusinessUnit
    {
        // Atualizar dados básicos do BusinessUnit
        $unitData = \Illuminate\Support\Arr::except($data, ['hours']);
        $this->repository->update($unit->business_unit_id, $unitData);
        $unit->refresh();

        // Atualizar horários se fornecidos
        if ($hours !== null) {
            $this->syncBusinessUnitHours($unit, $hours);
        }

        return $unit->fresh(['businessUnitHours']);
    }

    /**
     * Sincroniza horários de funcionamento do BusinessUnit
     */
    protected function syncBusinessUnitHours(BusinessUnit $unit, array $hours): void
    {
        $existingHours = $unit->businessUnitHours()->get()->keyBy('day_of_week');
        $newHours = [];
        
        foreach ($hours as $hour) {
            // Only process if closed or has valid times
            if (($hour['is_closed'] ?? false) || (!empty($hour['opening_time']) && !empty($hour['closing_time']))) {
                $dayOfWeek = $hour['day_of_week'];
                $existing = $existingHours->get($dayOfWeek);
                
                // Check if update is needed
                $needsUpdate = !$existing || 
                    $existing->opening_time !== ($hour['opening_time'] ?? null) ||
                    $existing->closing_time !== ($hour['closing_time'] ?? null) ||
                    $existing->is_closed !== ($hour['is_closed'] ?? false);
                
                if ($needsUpdate) {
                    $newHours[] = [
                        'day_of_week' => $dayOfWeek,
                        'opening_time' => $hour['opening_time'] ?? null,
                        'closing_time' => $hour['closing_time'] ?? null,
                        'is_closed' => $hour['is_closed'] ?? false,
                    ];
                }
            }
        }
        
        // Delete hours that are no longer in the request
        $requestedDays = collect($hours)
            ->filter(fn($h) => ($h['is_closed'] ?? false) || (!empty($h['opening_time']) && !empty($h['closing_time'])))
            ->pluck('day_of_week')
            ->toArray();
        
        $unit->businessUnitHours()
            ->whereNotIn('day_of_week', $requestedDays)
            ->delete();
        
        // Bulk upsert for better performance
        if (!empty($newHours)) {
            foreach ($newHours as $hourData) {
                $unit->businessUnitHours()->updateOrCreate(
                    ['day_of_week' => $hourData['day_of_week']],
                    [
                        'opening_time' => $hourData['opening_time'],
                        'closing_time' => $hourData['closing_time'],
                        'is_closed' => $hourData['is_closed'],
                    ]
                );
            }
        }
    }
}
