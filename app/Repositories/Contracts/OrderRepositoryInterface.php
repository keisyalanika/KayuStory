<?php

namespace App\Repositories\Contracts;

use App\Models\Order;
use Illuminate\Support\Collection;

interface OrderRepositoryInterface
{
    /**
     * @return Collection<int, array<string, mixed>>
     */
    public function allData(): Collection;

    /**
     * @return array<string, mixed>|null
     */
    public function findData(string $id): ?array;

    public function findModel(string $id): ?Order;

    /**
     * @param  array<string, mixed>  $attributes
     * @param  array<int, string>  $photos
     * @param  array<int, array<string, mixed>>  $logs
     * @param  array<int, string>  $revisionNotes
     */
    public function create(array $attributes, array $photos = [], array $logs = [], array $revisionNotes = []): Order;

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function update(string $id, array $attributes): ?Order;

    /**
     * @param  array<string, mixed>  $log
     */
    public function addLog(string $id, array $log): void;

    public function addRevisionNote(string $id, string $note): void;

    public function nextId(): string;

    public function latestId(): ?string;

    public function deleteAll(): void;
}
