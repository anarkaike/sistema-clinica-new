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
        if (! Schema::hasTable('taxonomies')) {
            Schema::create('taxonomies', function (Blueprint $table) {
                $table->bigIncrements('taxonomy_id');
                $table->string('taxable_type'); // Model class (ex: 'App\Models\Doc')
                $table->unsignedBigInteger('taxable_id'); // ID do modelo relacionado
                $table->unsignedBigInteger('market_vertical_id')->nullable();
                $table->string('name');
                $table->string('slug')->nullable();
                $table->text('description')->nullable();
                $table->string('type')->nullable()->index(); // Tipo de taxonomia (ex: 'category', 'tag')
                $table->unsignedBigInteger('parent_id')->nullable();
                $table->integer('display_order')->default(0);
                $table->boolean('is_global')->default(false)->index();
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->softDeletes();
                $table->unsignedBigInteger('deleted_by')->nullable();

                $table->foreign('market_vertical_id')->references('market_vertical_id')->on('market_verticals')->onDelete('set null');
                $table->foreign('parent_id')->references('taxonomy_id')->on('taxonomies')->onDelete('set null');

                // Índice polimórfico
                $table->index(['taxable_type', 'taxable_id']);

                // Índices para queries
                $table->index(['type', 'is_global']);
                $table->index(['market_vertical_id', 'is_global']);
                $table->index(['parent_id']);
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('taxonomies');
    }
};
