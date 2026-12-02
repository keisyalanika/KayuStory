<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ReplaceOrdersRequest;
use App\Http\Requests\StoreOrderRequest;
use App\Services\ApiOrderService;
use Illuminate\Http\JsonResponse;

class OrderController extends Controller
{
    public function __construct(private readonly ApiOrderService $orders) {}

    public function index(): JsonResponse
    {
        return response()->json($this->orders->all());
    }

    public function store(StoreOrderRequest $request): JsonResponse
    {
        return response()->json($this->orders->create($request->all()), 201);
    }

    public function replace(ReplaceOrdersRequest $request): JsonResponse
    {
        return response()->json($this->orders->replace($request->input('orders', [])));
    }

    public function reset(): JsonResponse
    {
        return response()->json($this->orders->reset());
    }
}
