<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\LoginRequest;
use App\Services\DemoAuthService;
use Illuminate\Http\JsonResponse;

class AuthController extends Controller
{
    public function __construct(private readonly DemoAuthService $auth) {}

    public function session(): JsonResponse
    {
        return response()->json(
            $this->auth->currentUser() ?? config('kayustory.default_session'),
        );
    }

    public function login(LoginRequest $request): JsonResponse
    {
        $user = $request->only(['role', 'name', 'email', 'orderId']);

        $this->auth->login($user);

        return response()->json($user);
    }

    public function logout(): JsonResponse
    {
        $this->auth->logout();

        return response()->json(null);
    }
}
