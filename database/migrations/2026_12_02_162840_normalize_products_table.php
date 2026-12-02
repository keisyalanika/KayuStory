<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->string('name')->nullable()->after('id');
            $table->string('title_formatted')->nullable()->after('name');
            $table->string('badge')->nullable()->after('title_formatted');
            $table->string('tag')->nullable()->after('badge');
            $table->text('description')->nullable()->after('tag');
            $table->unsignedInteger('price')->default(0)->after('description');
            $table->unsignedInteger('normal_price')->default(0)->after('price');
            $table->string('image_url')->nullable()->after('normal_price');
            $table->string('lineup_url')->nullable()->after('image_url');
            $table->string('material')->nullable()->after('lineup_url');
            $table->string('capacity')->nullable()->after('material');
            $table->string('charger')->nullable()->after('capacity');
            $table->string('lead_time')->nullable()->after('charger');
        });

        Schema::create('product_features', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->constrained()->cascadeOnDelete();
            $table->string('label');
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->timestamps();

            $table->index(['product_id', 'sort_order']);
        });

        Schema::create('product_colors', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->constrained()->cascadeOnDelete();
            $table->string('code');
            $table->string('name');
            $table->string('label')->nullable();
            $table->string('hex', 20);
            $table->string('border_hex', 20)->nullable();
            $table->string('tone')->nullable();
            $table->text('description')->nullable();
            $table->string('image_url')->nullable();
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->timestamps();

            $table->unique(['product_id', 'code']);
            $table->index(['product_id', 'sort_order']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('product_colors');
        Schema::dropIfExists('product_features');

        Schema::table('products', function (Blueprint $table) {
            $table->dropColumn([
                'name',
                'title_formatted',
                'badge',
                'tag',
                'description',
                'price',
                'normal_price',
                'image_url',
                'lineup_url',
                'material',
                'capacity',
                'charger',
                'lead_time',
            ]);
        });
    }
};
