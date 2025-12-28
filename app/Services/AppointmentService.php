<?php

namespace App\Services;

use App\Repositories\Contracts\AppointmentRepositoryInterface;

class AppointmentService
{
    protected $appointmentRepository;

    public function __construct(AppointmentRepositoryInterface $appointmentRepository)
    {
        $this->appointmentRepository = $appointmentRepository;
    }

    // Métodos para lógica de negócio, ex: findAppointment, updateAppointment, performSync, etc.
    public function findAppointment($id)
    {
        return $this->appointmentRepository->find($id);
    }

    public function performSync($modelClass, $businessId, $since, $excludeIds, $selectFields, $resourceClass)
    {
        // Lógica delegada, similar à do controller ou ajustada
        $changedQuery = $modelClass::query()->forBusiness($businessId)->changedSince($since)->excludeIds($excludeIds);
        $deletedQuery = $modelClass::query()->select($selectFields)->forBusiness($businessId)->onlyDeleted()->when($since, function ($q) use ($since) {
            $q->where('deleted_at', '>=', $since);
        });
        $changed = $resourceClass::collection($changedQuery->get());
        return response()->json([
            'changed' => $changed,
            'deleted' => $deletedQuery->get(),
            'serverTime' => now()->toIso8601String(),
        ]);
    }

    // Adicione mais métodos conforme necessário
}
