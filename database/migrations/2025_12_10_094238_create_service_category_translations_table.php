<?php

declare(strict_types=1);

use App\Models\ServiceCategory;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('service_category_translations', function (Blueprint $table) {
            $table->id();

            $table->foreignIdFor(ServiceCategory::class, 'item_id')
                ->constrained('service_categories')
                ->cascadeOnDelete();

            $table->string('locale');

            $table->string('name')->nullable();
            $table->string('description')->nullable();

            $table->unique(['item_id', 'locale']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('service_category_translations');
    }
};
