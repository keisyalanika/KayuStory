<?php

namespace App\Repositories\Eloquent;

use App\Models\Order;
use App\Repositories\Contracts\OrderRepositoryInterface;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class EloquentOrderRepository implements OrderRepositoryInterface
{
    /**
     * @return Collection<int, array<string, mixed>>
     */
    public function allData(): Collection
    {
        return Order::query()
            ->with(['photos', 'logs', 'revisionNotes'])
            ->orderByDesc('id')
            ->get()
            ->map(fn (Order $order): array => $order->toLegacyArray())
            ->values();
    }

    /**
     * @return array<string, mixed>|null
     */
    public function findData(string $id): ?array
    {
        $order = Order::query()
            ->with(['photos', 'logs', 'revisionNotes'])
            ->find($id);

        return $order?->toLegacyArray();
    }

    public function findModel(string $id): ?Order
    {
        return Order::query()->with(['photos', 'logs', 'revisionNotes'])->find($id);
    }

    /**
     * @param  array<string, mixed>  $attributes
     * @param  array<int, string>  $photos
     * @param  array<int, array<string, mixed>>  $logs
     * @param  array<int, string>  $revisionNotes
     */
    public function create(array $attributes, array $photos = [], array $logs = [], array $revisionNotes = []): Order
    {
        return DB::transaction(function () use ($attributes, $photos, $logs, $revisionNotes): Order {
            $order = new Order;
            $order->id = (string) $attributes['id'];
            $order->data = $attributes['data'] ?? [];
            $order->fill($attributes);
            $order->save();

            foreach (array_values($photos) as $index => $photo) {
                $order->photos()->create([
                    'path' => (string) $photo,
                    'sort_order' => $index,
                ]);
            }

            foreach (array_values($logs) as $log) {
                $order->logs()->create([
                    'lane' => $log['lane'] ?? 'Sistem Website',
                    'message' => $log['message'] ?? '',
                    'logged_at' => $log['logged_at'] ?? now(),
                ]);
            }

            foreach (array_values($revisionNotes) as $note) {
                $order->revisionNotes()->create(['note' => (string) $note]);
            }

            return $order->load(['photos', 'logs', 'revisionNotes']);
        });
    }

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function update(string $id, array $attributes): ?Order
    {
        $order = Order::find($id);

        if (! $order) {
            return null;
        }

        $order->fill($attributes);
        $order->save();

        return $order->load(['photos', 'logs', 'revisionNotes']);
    }

    /**
     * @param  array<string, mixed>  $log
     */
    public function addLog(string $id, array $log): void
    {
        $order = Order::find($id);

        if (! $order) {
            return;
        }

        $order->logs()->create([
            'lane' => $log['lane'] ?? 'Sistem Website',
            'message' => $log['message'] ?? '',
            'logged_at' => $log['logged_at'] ?? now(),
        ]);
    }

    public function addRevisionNote(string $id, string $note): void
    {
        $order = Order::find($id);

        if (! $order) {
            return;
        }

        $order->revisionNotes()->create(['note' => $note]);
    }

    public function nextId(): string
    {
        $max = Order::query()->pluck('id')->reduce(function (int $carry, string $id): int {
            if (preg_match('/^KSG-(\d+)$/', $id, $matches) === 1) {
                return max($carry, (int) $matches[1]);
            }

            return $carry;
        }, 143);

        do {
            $max++;
            $id = 'KSG-'.str_pad((string) $max, 4, '0', STR_PAD_LEFT);
        } while (Order::find($id) !== null);

        return $id;
    }

    public function latestId(): ?string
    {
        return Order::query()->orderByDesc('id')->value('id');
    }

    public function deleteAll(): void
    {
        Order::query()->delete();
    }
}
