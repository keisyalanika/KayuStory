<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->foreignId('product_id')->nullable()->after('id')->constrained('products')->nullOnDelete();
            $table->string('customer_name')->nullable()->after('product_id');
            $table->string('phone')->nullable()->after('customer_name');
            $table->text('address')->nullable()->after('phone');
            $table->string('street')->nullable()->after('address');
            $table->string('benchmark')->nullable()->after('street');
            $table->string('province')->nullable()->after('benchmark');
            $table->string('city')->nullable()->after('province');
            $table->string('district')->nullable()->after('city');
            $table->string('subdistrict')->nullable()->after('district');
            $table->string('postal_code', 20)->nullable()->after('subdistrict');
            $table->text('courier_note')->nullable()->after('postal_code');
            $table->string('product_name')->nullable()->after('courier_note');
            $table->string('variant_color')->nullable()->after('product_name');
            $table->string('moment')->nullable()->after('variant_color');
            $table->text('custom_text')->nullable()->after('moment');
            $table->string('production_speed')->nullable()->after('custom_text');
            $table->unsignedInteger('production_speed_cost')->default(0)->after('production_speed');
            $table->string('grafir_option')->nullable()->after('production_speed_cost');
            $table->unsignedInteger('grafir_cost')->default(0)->after('grafir_option');
            $table->boolean('has_card')->default(false)->after('grafir_cost');
            $table->text('card_message')->nullable()->after('has_card');
            $table->unsignedInteger('price')->default(0)->after('card_message');
            $table->unsignedInteger('ongkir')->default(0)->after('price');
            $table->string('courier')->nullable()->after('ongkir');
            $table->unsignedInteger('total')->default(0)->after('courier');
            $table->string('status', 40)->nullable()->after('total');
            $table->date('ordered_at')->nullable()->after('status');
            $table->string('photo_url')->nullable()->after('ordered_at');
            $table->string('payment_method')->nullable()->after('photo_url');
            $table->string('drive_folder')->nullable()->after('payment_method');
            $table->unsignedInteger('sheet_row')->nullable()->after('drive_folder');
            $table->boolean('has_reviewed')->default(false)->after('sheet_row');
            $table->string('resi')->nullable()->after('has_reviewed');

            $table->index('status');
            $table->index('ordered_at');
        });

        Schema::create('order_photos', function (Blueprint $table) {
            $table->id();
            $table->string('order_id');
            $table->foreign('order_id')->references('id')->on('orders')->cascadeOnDelete();
            $table->string('path');
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->timestamps();

            $table->index(['order_id', 'sort_order']);
        });

        Schema::create('order_logs', function (Blueprint $table) {
            $table->id();
            $table->string('order_id');
            $table->foreign('order_id')->references('id')->on('orders')->cascadeOnDelete();
            $table->string('lane');
            $table->text('message');
            $table->dateTime('logged_at')->nullable();
            $table->timestamps();

            $table->index(['order_id', 'logged_at']);
        });

        Schema::create('order_revision_notes', function (Blueprint $table) {
            $table->id();
            $table->string('order_id');
            $table->foreign('order_id')->references('id')->on('orders')->cascadeOnDelete();
            $table->text('note');
            $table->timestamps();

            $table->index('order_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('order_revision_notes');
        Schema::dropIfExists('order_logs');
        Schema::dropIfExists('order_photos');

        Schema::table('orders', function (Blueprint $table) {
            $table->dropForeign(['product_id']);
            $table->dropColumn([
                'product_id',
                'customer_name',
                'phone',
                'address',
                'street',
                'benchmark',
                'province',
                'city',
                'district',
                'subdistrict',
                'postal_code',
                'courier_note',
                'product_name',
                'variant_color',
                'moment',
                'custom_text',
                'production_speed',
                'production_speed_cost',
                'grafir_option',
                'grafir_cost',
                'has_card',
                'card_message',
                'price',
                'ongkir',
                'courier',
                'total',
                'status',
                'ordered_at',
                'photo_url',
                'payment_method',
                'drive_folder',
                'sheet_row',
                'has_reviewed',
                'resi',
            ]);
        });
    }
};
