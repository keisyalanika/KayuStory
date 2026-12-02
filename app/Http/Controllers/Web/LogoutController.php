<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Services\DemoAuthService;
use Illuminate\Http\RedirectResponse;

class LogoutController extends Controller
{
    public function store(DemoAuthService $auth): RedirectResponse
    {
        $auth->logout();

        return redirect()->route('login');
    }
}
