<?php

namespace App\Services;

use App\Repositories\Contracts\SessionRepositoryInterface;

class DemoAuthService
{
    public function __construct(private readonly SessionRepositoryInterface $sessions) {}

    /**
     * @return array{role: string, name: string, email: string, orderId?: string}|null
     */
    public function currentUser(): ?array
    {
        return $this->sessions->current();
    }

    /**
     * @param  array{role: string, name: string, email: string, orderId?: string}  $user
     */
    public function login(array $user): void
    {
        $this->sessions->store($user);
    }

    public function logout(): void
    {
        $this->sessions->clear();
    }
}
