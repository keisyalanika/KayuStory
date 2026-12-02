<?php

namespace App\Services;

use App\Models\AppSession;

class DemoAuthService
{
    private const SESSION_KEY = 'kayustory_user';

    /**
     * @return array{role: string, name: string, email: string, orderId?: string}|null
     */
    public function currentUser(): ?array
    {
        return session(self::SESSION_KEY);
    }

    /**
     * @param  array{role: string, name: string, email: string, orderId?: string}  $user
     */
    public function login(array $user): void
    {
        session()->put(self::SESSION_KEY, $user);

        AppSession::updateOrCreate(
            ['id' => 'current'],
            ['user' => $user],
        );
    }

    public function logout(): void
    {
        session()->forget(self::SESSION_KEY);

        $session = AppSession::find('current');

        if ($session) {
            $session->user = null;
            $session->save();
        }
    }
}
