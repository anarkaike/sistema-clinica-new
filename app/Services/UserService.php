<?php

namespace App\Services;

use App\Repositories\Contracts\UserRepositoryInterface;

class UserService
{
    protected $userRepository;

    public function __construct(UserRepositoryInterface $userRepository)
    {
        $this->userRepository = $userRepository;
    }

    // Métodos para lógica de negócio, ex: findUser, updateUser, etc.
    public function findUser($id)
    {
        return $this->userRepository->find($id);
    }

    // Adicione mais métodos conforme necessário
}
