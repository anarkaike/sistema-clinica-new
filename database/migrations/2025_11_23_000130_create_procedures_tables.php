<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public $withinTransaction = false;

    public function up(): void
    {
        if (! Schema::hasTable('service_categories')) {
            Schema::create('service_categories', function (Blueprint $table) {
                $table->bigIncrements('service_categorie_id');
                $table->unsignedBigInteger('market_vertical_id')->nullable();
                $table->unsignedBigInteger('business_id')->nullable();
                $table->unsignedBigInteger('business_unit_id')->nullable();
                $table->string('name')->nullable();
                $table->boolean('is_active')->default(true);
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->softDeletes();
                $table->unsignedBigInteger('deleted_by')->nullable();
                $table->foreign('market_vertical_id')->references('market_vertical_id')->on('market_verticals');
                $table->foreign('business_id')->references('business_id')->on('businesses')->onDelete('cascade');
                $table->foreign('business_unit_id')->references('business_unit_id')->on('business_units')->onDelete('set null');
            });
        }

        if (! Schema::hasTable('services')) {
            Schema::create('services', function (Blueprint $table) {
                $table->bigIncrements('service_id');
                $table->unsignedBigInteger('business_id');
                $table->unsignedBigInteger('business_unit_id')->nullable();
                $table->unsignedBigInteger('service_categorie_id')->nullable();
                $table->string('name')->nullable();
                $table->text('description')->nullable();
                $table->integer('duration_minutes');
                $table->decimal('price', 10, 2);
                $table->decimal('price_promotional', 10, 2)->nullable();
                $table->integer('min_sessions')->default(1);
                $table->integer('max_sessions')->default(1);
                $table->string('session_frequency_notes')->nullable();
                $table->text('pre_service_recommendations')->nullable();
                $table->text('post_service_recommendations')->nullable();
                $table->boolean('is_active')->default(true);
                $table->boolean('is_package_only')->default(false);
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->softDeletes();
                $table->unsignedBigInteger('deleted_by')->nullable();
                $table->foreign('business_id')->references('business_id')->on('businesses')->onDelete('cascade');
                $table->foreign('business_unit_id')->references('business_unit_id')->on('business_units')->onDelete('set null');
                $table->foreign('service_categorie_id')->references('service_categorie_id')->on('service_categories')->onDelete('set null');
            });
        }

        if (! Schema::hasTable('service_packages')) {
            Schema::create('service_packages', function (Blueprint $table) {
                $table->bigIncrements('service_package_id');
                $table->unsignedBigInteger('business_id');
                $table->unsignedBigInteger('business_unit_id');
                $table->string('name')->nullable();
                $table->text('description')->nullable();
                $table->decimal('total_price', 10, 2);
                $table->decimal('discount_amount', 10, 2)->default(0);
                $table->boolean('is_active')->default(true);
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->softDeletes();
                $table->unsignedBigInteger('deleted_by')->nullable();
                $table->foreign('business_id')->references('business_id')->on('businesses');
                $table->foreign('business_unit_id')->references('business_unit_id')->on('business_units');
            });
        }

        if (! Schema::hasTable('service_package_items')) {
            Schema::create('service_package_items', function (Blueprint $table) {
                $table->bigIncrements('service_package_item_id');
                $table->unsignedBigInteger('service_package_id');
                $table->unsignedBigInteger('service_id');
                $table->integer('quantity')->default(1);
                $table->decimal('unit_price', 10, 2)->default(0);
                $table->decimal('discount_amount', 10, 2)->nullable();
                $table->decimal('total_price', 10, 2)->default(0);
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->softDeletes();
                $table->unsignedBigInteger('deleted_by')->nullable();
                $table->foreign('service_package_id')->references('service_package_id')->on('service_packages');
                $table->foreign('service_id')->references('service_id')->on('services');
            });
        }
    }
};
