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
            'email.required' => 'Email staff wajib diisi.',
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

    public function loginWithGoogle(DemoAuthService $auth): void
    {
        $auth->login([
            'role' => 'customer',
            'name' => 'Keisya Lanika',
            'email' => 'keisya.lanika@gmail.com',
        ]);

        $this->redirectRoute('store');
    }

    public function login(DemoAuthService $auth): void
    {
        $this->validate();

        $email = trim($this->email);

        $auth->login([
            'role' => 'admin',
            'name' => 'Admin Operasional',
            'email' => $email !== '' ? $email : 'admin@kayustorygift.com',
        ]);

        $this->redirectRoute('admin');
    }

    public function render(): mixed
    {
        return view('livewire.pages.login');
    }
}
