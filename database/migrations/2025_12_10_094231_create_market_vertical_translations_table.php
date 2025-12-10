<?php

declare(strict_types=1);

use App\Models\MarketVertical;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('market_vertical_translations', function (Blueprint $table) {
            $table->id();

            $table->foreignIdFor(MarketVertical::class, 'item_id')
                ->constrained('market_verticals')
                ->cascadeOnDelete();

            $table->string('locale');

            $table->string('name')->nullable();
            $table->string('description')->nullable();

            $table->unique(['item_id', 'locale']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('market_vertical_translations');
    }
};
