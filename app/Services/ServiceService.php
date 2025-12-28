<?php

namespace App\Services;

use App\Repositories\Contracts\ServiceRepositoryInterface;

class ServiceService
{
    protected $serviceRepository;

    public function __construct(ServiceRepositoryInterface $serviceRepository)
    {
        $this->serviceRepository = $serviceRepository;
    }

    // Métodos para lógica de negócio, ex: findService, updateService, etc.
    public function findService($id)
    {
        return $this->serviceRepository->find($id);
    }

    // Adicione mais métodos conforme necessário
}
