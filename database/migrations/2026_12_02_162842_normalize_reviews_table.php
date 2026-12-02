<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('reviews', function (Blueprint $table) {
            $table->foreignId('product_id')->nullable()->after('order_id')->constrained('products')->nullOnDelete();
            $table->string('user_name')->nullable()->after('product_id');
            $table->string('product_name')->nullable()->after('user_name');
            $table->unsignedTinyInteger('rating')->default(5)->after('product_name');
            $table->date('reviewed_at')->nullable()->after('rating');
            $table->text('comment')->nullable()->after('reviewed_at');
            $table->string('photo_url')->nullable()->after('comment');
            $table->boolean('verified_buyer')->default(true)->after('photo_url');

            $table->index(['order_id']);
            $table->index(['product_id']);
            $table->index(['rating']);
        });
    }

    public function down(): void
    {
        Schema::table('reviews', function (Blueprint $table) {
            $table->dropForeign(['product_id']);
            $table->dropIndex(['order_id']);
            $table->dropIndex(['product_id']);
            $table->dropIndex(['rating']);
            $table->dropColumn([
                'product_id',
                'user_name',
                'product_name',
                'rating',
                'reviewed_at',
                'comment',
                'photo_url',
                'verified_buyer',
            ]);
        });
    }
};
