<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;

class ConfigController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'moments' => config('kayustory.moments', []),
            'couriers' => config('kayustory.couriers', []),
            'statuses' => config('kayustory.statuses', []),
            'defaultPhotos' => config('kayustory.default_photos', []),
            'promoExpiry' => config('kayustory.promo_expiry'),
            'studio' => config('kayustory.studio', []),
            'defaultOrderId' => config('kayustory.default_order_id'),
            'defaultShipping' => config('kayustory.default_shipping', []),
            'cardPrice' => config('kayustory.card_price', 0),
            'paymentMethods' => config('kayustory.payment_methods', []),
            'productionSpeeds' => config('kayustory.production_speeds', []),
            'grafirOptions' => config('kayustory.grafir_options', []),
        ]);
    }
}
