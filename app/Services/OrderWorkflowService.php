<?php

namespace App\Services;

use App\Repositories\Contracts\OrderRepositoryInterface;
use Illuminate\Validation\ValidationException;

class OrderWorkflowService
{
    public function __construct(private readonly OrderRepositoryInterface $orders) {}

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function transition(string $orderId, array $attributes, string $lane, string $message): void
    {
        $order = $this->orders->findModel($orderId);

        if (! $order) {
            throw ValidationException::withMessages([
                'order' => 'Pesanan tidak ditemukan.',
            ]);
        }

        if ($attributes !== []) {
            $this->orders->update($orderId, $attributes);
        }

        $this->orders->addLog($orderId, [
            'lane' => $lane,
            'message' => $message,
            'logged_at' => now(),
        ]);
    }

    public function confirmPayment(string $orderId, ?string $paymentMethod = null): void
    {
        $this->transition(
            $orderId,
            ['status' => 'Lunas'],
            'Pelanggan',
            'Pembayaran '.($paymentMethod ?: 'QRIS').' terverifikasi lunas.',
        );

        $this->transition(
            $orderId,
            [],
            'Sistem Website',
            'Pesanan diteruskan ke Tim Desain Grafis untuk pembuatan draft mockup ukiran.',
        );
    }

    public function approveDraft(string $orderId): void
    {
        $this->transition(
            $orderId,
            ['status' => 'Desain Disetujui'],
            'Pelanggan',
            'Pelanggan menyetujui draft desain ukiran kayu.',
        );

        $this->transition(
            $orderId,
            [],
            'Produksi & Packing',
            'Masuk antrean workshop untuk pemotongan & ukir laser kayu pinus.',
        );
    }

    public function requestRevision(string $orderId, string $note): void
    {
        $order = $this->orders->findModel($orderId);

        if (! $order) {
            throw ValidationException::withMessages(['order' => 'Pesanan tidak ditemukan.']);
        }

        $this->orders->update($orderId, ['status' => 'Revisi Diminta']);
        $this->orders->addRevisionNote($orderId, $note);

        $this->orders->addLog($orderId, [
            'lane' => 'Pelanggan',
            'message' => 'Catatan revisi dikirim: "'.$note.'"',
            'logged_at' => now(),
        ]);

        $this->orders->addLog($orderId, [
            'lane' => 'Tim Grafis',
            'message' => 'Desainer sedang menyesuaikan draft sesuai instruksi pembeli.',
            'logged_at' => now(),
        ]);
    }

    public function markReceived(string $orderId): void
    {
        $this->transition(
            $orderId,
            ['status' => 'Diterima'],
            'Pelanggan',
            'Paket kado kayu telah sampai dan diterima dengan baik. Terima kasih!',
        );
    }
}
