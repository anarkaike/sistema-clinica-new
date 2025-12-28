<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public $withinTransaction = false;

    public function up(): void
    {
        if (! Schema::hasTable('market_verticals')) {
            Schema::create('market_verticals', function (Blueprint $table) {
                $table->bigIncrements('market_vertical_id');
                $table->string('name', 100)->nullable()->unique();
                $table->string('key', 50)->unique();
                $table->boolean('is_active')->default(true);
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->softDeletes();
                $table->unsignedBigInteger('deleted_by')->nullable();
            });
        }

        if (! Schema::hasTable('plans')) {
            Schema::create('plans', function (Blueprint $table) {
                $table->bigIncrements('plan_id');
                $table->string('name', 100)->nullable()->unique();
                $table->text('description')->nullable();
                $table->decimal('price', 10, 2)->nullable();
                $table->string('billing_cycle')->nullable();
                $table->boolean('is_active')->default(true);
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
            });
        }

        if (! Schema::hasTable('modules')) {
            Schema::create('modules', function (Blueprint $table) {
                $table->bigIncrements('module_id');
                $table->string('module_name', 100)->unique();
                $table->string('module_key', 50)->unique();
                $table->text('description')->nullable();
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->softDeletes();
                $table->unsignedBigInteger('deleted_by')->nullable();
            });
        }

        if (! Schema::hasTable('plan_modules')) {
            Schema::create('plan_modules', function (Blueprint $table) {
                $table->unsignedBigInteger('plan_id');
                $table->unsignedBigInteger('module_id');
                $table->timestamp('created_at')->useCurrent();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->primary(['plan_id', 'module_id']);
                $table->foreign('plan_id')->references('plan_id')->on('plans');
                $table->foreign('module_id')->references('module_id')->on('modules');
            });
        }

        if (! Schema::hasTable('businesses')) {
            Schema::create('businesses', function (Blueprint $table) {
                $table->bigIncrements('business_id');
                $table->unsignedBigInteger('market_vertical_id');
                $table->string('name')->unique();
                $table->unsignedBigInteger('plan_id')->nullable();
                $table->string('domain')->nullable()->unique();
                $table->string('slug', 100)->nullable()->unique();
                $table->json('colors')->nullable();
                $table->json('images')->nullable();
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->softDeletes();
                $table->unsignedBigInteger('deleted_by')->nullable();
                $table->foreign('market_vertical_id')->references('market_vertical_id')->on('market_verticals');
                $table->foreign('plan_id')->references('plan_id')->on('plans');
            });
        }

        if (! Schema::hasTable('api_keys')) {
            Schema::create('api_keys', function (Blueprint $table) {
                $table->bigIncrements('api_key_id');
                $table->unsignedBigInteger('business_id');
                $table->string('name', 120);
                $table->text('secret_hash');
                $table->char('last_four', 4);
                $table->json('scopes')->nullable();
                $table->timestamp('last_used_at')->nullable();
                $table->timestamp('expires_at')->nullable();
                $table->timestamp('revoked_at')->nullable();
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->foreign('business_id')->references('business_id')->on('businesses')->onDelete('cascade');
            });
        }
    }

    public function down(): void
    {
        if (Schema::getConnection()->getDriverName() === 'sqlite') {
            return;
        }

        Schema::dropIfExists('api_keys');
        Schema::dropIfExists('businesses');
        Schema::dropIfExists('plan_modules');
        Schema::dropIfExists('modules');
        Schema::dropIfExists('plans');
        Schema::dropIfExists('market_verticals');
    }
};
