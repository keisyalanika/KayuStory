<?php

use App\Livewire\Pages\Admin\Dashboard;
use App\Livewire\Pages\Home;
use App\Livewire\Pages\Login;
use App\Livewire\Pages\Store;
use Illuminate\Support\Facades\Route;

Route::livewire('/', Home::class)->name('home');

Route::livewire('/login', Login::class)->name('login');

Route::livewire('/toko', Store::class)->name('store');

Route::livewire('/admin', Dashboard::class)->name('admin');
