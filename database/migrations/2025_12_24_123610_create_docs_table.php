<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public $withinTransaction = false;

    /**
     * Run the migrations.
     */
    public function up(): void
    {
        if (! Schema::hasTable('docs')) {
            Schema::create('docs', function (Blueprint $table) {
                $table->bigIncrements('doc_id');
                $table->unsignedBigInteger('business_id')->nullable()->index();
                $table->unsignedBigInteger('business_unit_id')->nullable()->index();
                $table->unsignedBigInteger('market_vertical_id')->nullable();
                $table->unsignedBigInteger('owner_id')->nullable();
                $table->string('title');
                $table->text('content')->nullable();
                $table->text('excerpt')->nullable();
                $table->string('visibility_level')->default('private')->index(); // 'private', 'unit', 'business', 'public_link'
                $table->string('public_token')->nullable()->unique();
                $table->boolean('is_global')->default(false)->index();
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->softDeletes();
                $table->unsignedBigInteger('deleted_by')->nullable();

                $table->foreign('business_id')->references('business_id')->on('businesses')->onDelete('cascade');
                $table->foreign('business_unit_id')->references('business_unit_id')->on('business_units')->onDelete('set null');
                $table->foreign('market_vertical_id')->references('market_vertical_id')->on('market_verticals')->onDelete('set null');
                $table->foreign('owner_id')->references('id')->on('users')->onDelete('set null');

                $table->index(['business_id', 'visibility_level']);
                $table->index(['business_id', 'business_unit_id', 'visibility_level']);
                $table->index(['business_id', 'updated_at']);
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('docs');
    }
};
