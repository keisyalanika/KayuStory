<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreOrderRequest extends FormRequest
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
            'name' => ['required', 'string', 'max:120'],
            'phone' => ['required', 'string', 'max:30'],
            'address' => ['required', 'string', 'max:1000'],
            'street' => ['nullable', 'string', 'max:255'],
            'benchmark' => ['nullable', 'string', 'max:255'],
            'province' => ['nullable', 'string', 'max:120'],
            'city' => ['nullable', 'string', 'max:120'],
            'district' => ['nullable', 'string', 'max:120'],
            'subdistrict' => ['nullable', 'string', 'max:120'],
            'postalCode' => ['nullable', 'string', 'max:20'],
            'courierNote' => ['nullable', 'string', 'max:500'],
            'product' => ['required', 'string', 'max:120'],
            'variantColor' => ['nullable', 'string', 'max:120'],
            'moment' => ['required', 'string', 'max:120'],
            'customText' => ['required', 'string', 'max:500'],
            'productionSpeed' => [
                'nullable',
                Rule::in(array_column(config('kayustory.production_speeds', []), 'label')),
            ],
            'productionSpeedCost' => ['nullable', 'integer', 'min:0'],
            'grafirOption' => [
                'nullable',
                Rule::in(array_column(config('kayustory.grafir_options', []), 'label')),
            ],
            'grafirCost' => ['nullable', 'integer', 'min:0'],
            'card' => ['required', 'boolean'],
            'cardMsg' => ['nullable', 'string', 'max:500'],
            'price' => ['required', 'integer', 'min:0'],
            'ongkir' => ['required', 'integer', 'min:0'],
            'courier' => ['required', 'string', 'max:80'],
            'photoUrl' => ['required', 'string'],
            'photos' => ['nullable', 'array', 'max:16'],
            'photos.*' => ['string'],
            'paymentMethod' => [
                'required',
                'string',
                Rule::in(config('kayustory.payment_methods', [])),
            ],
        ];
    }
}
