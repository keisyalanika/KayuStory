<?php

use App\Http\Controllers\Web\AdminController;
use App\Http\Controllers\Web\HomeController;
use App\Http\Controllers\Web\LoginController;
use App\Http\Controllers\Web\LogoutController;
use App\Http\Controllers\Web\StoreController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');

Route::get('/login', [LoginController::class, 'show'])->name('login');
Route::post('/logout', [LogoutController::class, 'store'])->name('logout');

Route::get('/toko', [StoreController::class, 'index'])->name('store');

Route::get('/admin', [AdminController::class, 'index'])->name('admin');
