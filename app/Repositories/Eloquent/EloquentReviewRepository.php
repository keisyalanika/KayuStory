<?php

namespace App\Repositories\Eloquent;

use App\Models\Review;
use App\Repositories\Contracts\ReviewRepositoryInterface;
use Illuminate\Support\Collection;

class EloquentReviewRepository implements ReviewRepositoryInterface
{
    /**
     * @return Collection<int, array<string, mixed>>
     */
    public function allData(): Collection
    {
        return Review::query()
            ->orderBy('created_at')
            ->orderBy('id')
            ->get()
            ->map(fn (Review $review): array => $review->toLegacyArray())
            ->values();
    }

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function create(array $attributes): Review
    {
        $review = new Review;
        $review->id = (string) $attributes['id'];
        $review->data = $attributes['data'] ?? [];
        $review->fill($attributes);
        $review->save();

        return $review;
    }

    public function deleteAll(): void
    {
        Review::query()->delete();
    }
}
