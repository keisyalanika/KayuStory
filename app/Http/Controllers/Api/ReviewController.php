<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreReviewRequest;
use App\Repositories\Contracts\OrderRepositoryInterface;
use App\Repositories\Contracts\ReviewRepositoryInterface;
use App\Services\ReviewService;
use Illuminate\Http\JsonResponse;

class ReviewController extends Controller
{
    public function __construct(
        private readonly ReviewRepositoryInterface $reviews,
        private readonly OrderRepositoryInterface $orders,
        private readonly ReviewService $reviewService,
    ) {}

    public function index(): JsonResponse
    {
        return response()->json($this->reviews->allData());
    }

    public function store(StoreReviewRequest $request): JsonResponse
    {
        $review = $this->reviewService->create($request->all());

        return response()->json([
            'review' => $review,
            'reviews' => $this->reviews->allData(),
            'orders' => $this->orders->allData(),
        ], 201);
    }
}
