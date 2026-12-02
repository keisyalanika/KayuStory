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

    public function test_login_page_renders_role_switcher(): void
    {
        $this->get('/login')
            ->assertOk()
            ->assertSeeText('Selamat Datang')
            ->assertSeeText('Pelanggan (User)')
            ->assertSeeText('Admin / Staff');
    }

    public function test_customer_login_stores_session_and_redirects_to_store(): void
    {
        Livewire::test(Login::class)
            ->set('role', 'customer')
            ->set('email', 'keisya.lanika@gmail.com')
            ->set('password', 'rahasia')
            ->call('login')
            ->assertHasNoErrors()
            ->assertRedirect(route('store'));

        $user = AppSession::find('current')?->user;

        $this->assertSame('customer', $user['role']);
        $this->assertSame('keisya.lanika', $user['name']);
        $this->assertSame('keisya.lanika@gmail.com', $user['email']);
    }

    public function test_quick_admin_login_redirects_to_admin_dashboard(): void
    {
        Livewire::test(Login::class)
            ->call('quickAdmin')
            ->assertRedirect(route('admin'));

        $user = AppSession::find('current')?->user;

        $this->assertSame('admin', $user['role']);
        $this->assertSame('Admin Operasional', $user['name']);
        $this->assertSame('admin@kayustorygift.com', $user['email']);
    }

    public function test_login_requires_email_and_password(): void
    {
        Livewire::test(Login::class)
            ->call('login')
            ->assertHasErrors(['email', 'password']);
    }
}
