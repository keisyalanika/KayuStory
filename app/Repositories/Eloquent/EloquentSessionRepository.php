<?php

namespace App\Repositories\Eloquent;

use App\Models\AppSession;
use App\Repositories\Contracts\SessionRepositoryInterface;

class EloquentSessionRepository implements SessionRepositoryInterface
{
    /**
     * @return array{role: string, name: string, email: string, orderId?: string}|null
     */
    public function current(): ?array
    {
        $session = AppSession::find('current');

        if (! $session) {
            return null;
        }

        if ($session->role && $session->name && $session->email) {
            return [
                'role' => $session->role,
                'name' => $session->name,
                'email' => $session->email,
                'orderId' => $session->order_id,
            ];
        }

        return $session->user;
    }

    /**
     * @param  array{role: string, name: string, email: string, orderId?: string}  $user
     */
    public function store(array $user): void
    {
        AppSession::updateOrCreate(
            ['id' => 'current'],
            [
                'role' => $user['role'] ?? null,
                'name' => $user['name'] ?? null,
                'email' => $user['email'] ?? null,
                'order_id' => $user['orderId'] ?? null,
                'user' => $user,
            ],
        );
    }

    public function clear(): void
    {
        $session = AppSession::find('current');

        if (! $session) {
            return;
        }

        $session->fill([
            'role' => null,
            'name' => null,
            'email' => null,
            'order_id' => null,
            'user' => null,
        ]);
        $session->save();
    }
}
