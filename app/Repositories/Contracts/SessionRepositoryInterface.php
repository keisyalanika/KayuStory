<?php

namespace App\Repositories\Contracts;

interface SessionRepositoryInterface
{
    /**
     * @return array{role: string, name: string, email: string, orderId?: string}|null
     */
    public function current(): ?array;

    /**
     * @param  array{role: string, name: string, email: string, orderId?: string}  $user
     */
    public function store(array $user): void;

    public function clear(): void;
}
