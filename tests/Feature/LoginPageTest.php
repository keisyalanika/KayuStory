<?php

namespace Tests\Feature;

use App\Livewire\Pages\Login;
use App\Models\AppSession;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Livewire\Livewire;
use Tests\TestCase;

class LoginPageTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->withoutVite();
    }

    public function test_login_page_renders_role_switcher_and_google_login(): void
    {
        $this->get('/login')
            ->assertOk()
            ->assertSeeText('Selamat Datang')
            ->assertSeeText('Pelanggan (User)')
            ->assertSeeText('Admin / Staff')
            ->assertSeeText('Lanjutkan dengan Google')
            ->assertSeeText('Login pelanggan hanya tersedia melalui Google.');
    }

    public function test_customer_google_login_stores_session_and_redirects_to_store(): void
    {
        Livewire::test(Login::class)
            ->call('loginWithGoogle')
            ->assertRedirect(route('store'));

        $user = AppSession::find('current')?->user;

        $this->assertSame('customer', $user['role']);
        $this->assertSame('Keisya Lanika', $user['name']);
        $this->assertSame('keisya.lanika@gmail.com', $user['email']);
    }

    public function test_admin_login_redirects_to_admin_dashboard(): void
    {
        Livewire::test(Login::class)
            ->set('role', 'admin')
            ->set('email', 'admin@kayustorygift.com')
            ->set('password', 'rahasia')
            ->call('login')
            ->assertHasNoErrors()
            ->assertRedirect(route('admin'));

        $user = AppSession::find('current')?->user;

        $this->assertSame('admin', $user['role']);
        $this->assertSame('Admin Operasional', $user['name']);
        $this->assertSame('admin@kayustorygift.com', $user['email']);
    }

    public function test_admin_login_requires_email_and_password(): void
    {
        Livewire::test(Login::class)
            ->set('role', 'admin')
            ->call('login')
            ->assertHasErrors(['email', 'password']);
    }
}
