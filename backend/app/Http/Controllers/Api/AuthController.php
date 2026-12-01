<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\LoginRequest;
use App\Models\AppSession;
use Illuminate\Http\JsonResponse;

class AuthController extends Controller
{
    public function session(): JsonResponse
    {
        $session = AppSession::find('current');

        return response()->json(
            $session?->user ?? config('kayustory.default_session'),
        );
    }

    public function login(LoginRequest $request): JsonResponse
    {
        $user = $request->only(['role', 'name', 'email', 'orderId']);

        AppSession::updateOrCreate(
            ['id' => 'current'],
            ['user' => $user],
        );

        return response()->json($user);
    }

    public function logout(): JsonResponse
    {
        $session = AppSession::find('current');

        if ($session) {
            $session->user = null;
            $session->save();
        }

        return response()->json(null);
    }
}
