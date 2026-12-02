<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('app_sessions', function (Blueprint $table) {
            $table->string('role', 20)->nullable()->after('id');
            $table->string('name')->nullable()->after('role');
            $table->string('email')->nullable()->after('name');
            $table->string('order_id')->nullable()->after('email');
        });
    }

    public function down(): void
    {
        Schema::table('app_sessions', function (Blueprint $table) {
            $table->dropColumn(['role', 'name', 'email', 'order_id']);
        });
    }
};
