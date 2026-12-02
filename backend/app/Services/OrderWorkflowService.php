<?php

namespace App\Services;

use App\Models\Order;
use Carbon\Carbon;
use Illuminate\Validation\ValidationException;

class OrderWorkflowService
{
    /**
     * @param  array<string, mixed>  $patch
     */
    public function transition(string $orderId, array $patch, string $lane, string $message): void
    {
        $order = Order::find($orderId);

        if (! $order) {
            throw ValidationException::withMessages([
                'order' => 'Pesanan tidak ditemukan.',
            ]);
        }

        $data = $order->data;
        $data = array_merge($data, $patch);
        $data['logs'] = array_merge($data['logs'] ?? [], [
            [
                'time' => 'Hari ini '.Carbon::now()->format('H:i'),
                'lane' => $lane,
                'message' => $message,
            ],
        ]);

        $order->data = $data;
        $order->save();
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
        $order = Order::find($orderId);

        if (! $order) {
            throw ValidationException::withMessages(['order' => 'Pesanan tidak ditemukan.']);
        }

        $notes = $order->data['revisionNotes'] ?? [];
        $notes[] = $note;

        $this->transition(
            $orderId,
            ['status' => 'Revisi Diminta', 'revisionNotes' => $notes],
            'Pelanggan',
            'Catatan revisi dikirim: "'.$note.'"',
        );

        $this->transition(
            $orderId,
            [],
            'Tim Grafis',
            'Desainer sedang menyesuaikan draft sesuai instruksi pembeli.',
        );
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
