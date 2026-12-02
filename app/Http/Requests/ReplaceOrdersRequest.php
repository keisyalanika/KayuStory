<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ReplaceOrdersRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'orders' => ['required', 'array'],
            'orders.*.id' => ['required', 'string', 'max:80'],
            'orders.*.name' => ['required', 'string', 'max:120'],
            'orders.*.phone' => ['required', 'string', 'max:30'],
            'orders.*.address' => ['required', 'string', 'max:1000'],
            'orders.*.product' => ['required', 'string', 'max:120'],
            'orders.*.moment' => ['required', 'string', 'max:120'],
            'orders.*.customText' => ['required', 'string', 'max:500'],
            'orders.*.card' => ['required', 'boolean'],
            'orders.*.price' => ['required', 'integer', 'min:0'],
            'orders.*.ongkir' => ['required', 'integer', 'min:0'],
            'orders.*.total' => ['required', 'integer', 'min:0'],
            'orders.*.courier' => ['required', 'string', 'max:80'],
            'orders.*.status' => ['required', 'string', Rule::in(config('kayustory.statuses', []))],
            'orders.*.date' => ['required', 'string', 'max:50'],
            'orders.*.photoUrl' => ['required', 'string'],
            'orders.*.photos' => ['nullable', 'array'],
            'orders.*.photos.*' => ['string'],
            'orders.*.logs' => ['required', 'array'],
            'orders.*.logs.*.time' => ['required', 'string'],
            'orders.*.logs.*.lane' => [
                'required',
                Rule::in([
                    'Pelanggan',
                    'Sistem Website',
                    'Admin & Keuangan',
                    'Tim Grafis',
                    'Produksi & Packing',
                ]),
            ],
            'orders.*.logs.*.message' => ['required', 'string'],
        ];
    }
}
