<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('business_integrations')) {
            Schema::create('business_integrations', function (Blueprint $table) {
                $table->bigIncrements('id');
                $table->unsignedBigInteger('business_id');
                $table->string('provider', 50);
                $table->string('status', 20)->default('active');
                $table->jsonb('credentials');
                $table->jsonb('settings')->nullable();
                $table->string('webhook_url', 500)->nullable();
                $table->timestamps();

                $table->foreign('business_id')
                    ->references('business_id')
                    ->on('businesses')
                    ->onDelete('cascade');

                $table->unique(['business_id', 'provider']);
                $table->index(['provider', 'status']);
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('business_integrations');
    }
};
