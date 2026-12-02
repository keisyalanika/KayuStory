<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use Illuminate\Contracts\View\View;

class StoreController extends Controller
{
    public function index(): View
    {
        return view('pages.store');
    }
}
