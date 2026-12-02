<?php

namespace App\Livewire\Pages;

use App\Services\DemoAuthService;
use Livewire\Attributes\Title;
use Livewire\Component;

#[Title('Masuk Akun — Kayu Story')]
class Login extends Component
{
    public string $role = 'customer';

    public string $email = '';

    public string $password = '';

    public bool $showPassword = false;

    public ?string $errorMsg = null;

    /**
     * @return array<string, array<int, string>>
     */
    protected function rules(): array
    {
        return [
            'email' => ['required', 'string', 'max:255'],
            'password' => ['required', 'string', 'max:255'],
        ];
    }

    /**
     * @return array<string, string>
     */
    protected function messages(): array
    {
        return [
            'email.required' => 'Email atau nomor WhatsApp wajib diisi.',
            'password.required' => 'Kata sandi wajib diisi.',
        ];
    }

    public function setRole(string $role): void
    {
        if (! in_array($role, ['customer', 'admin'], true)) {
            return;
        }

        $this->role = $role;
        $this->errorMsg = null;
    }

    public function login(DemoAuthService $auth): void
    {
        $this->validate();

        $email = trim($this->email);
        $fallbackEmail = $this->role === 'admin'
            ? 'admin@kayustorygift.com'
            : 'keisya.lanika@gmail.com';

        $user = [
            'role' => $this->role,
            'name' => $this->displayName($email),
            'email' => $email !== '' ? $email : $fallbackEmail,
        ];

        $auth->login($user);

        $this->redirectRoute($this->role === 'admin' ? 'admin' : 'store');
    }

    public function quickCustomer(DemoAuthService $auth): void
    {
        $this->role = 'customer';
        $this->email = 'keisya.lanika@gmail.com';
        $this->password = '••••••••';
        $this->errorMsg = null;

        $this->login($auth);
    }

    public function quickAdmin(DemoAuthService $auth): void
    {
        $this->role = 'admin';
        $this->email = 'admin@kayustorygift.com';
        $this->password = '••••••••';
        $this->errorMsg = null;

        $this->login($auth);
    }

    public function render(): mixed
    {
        return view('livewire.pages.login');
    }

    private function displayName(string $email): string
    {
        if ($this->role === 'admin') {
            return 'Admin Operasional';
        }

        if ($email === '') {
            return 'Keisya Lanika';
        }

        return str_contains($email, '@')
            ? str($email)->before('@')->toString()
            : $email;
    }
}
