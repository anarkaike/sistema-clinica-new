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
        if (! Schema::hasTable('doc_users')) {
            Schema::create('doc_users', function (Blueprint $table) {
                $table->bigIncrements('doc_user_id');
                $table->unsignedBigInteger('doc_id');
                $table->unsignedBigInteger('user_id');
                $table->unsignedBigInteger('link_type_lookup_id'); // FK para lookups (ex: 'doc_user_role')
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();

                $table->foreign('doc_id')->references('doc_id')->on('docs')->onDelete('cascade');
                $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');
                $table->foreign('link_type_lookup_id')->references('lookup_id')->on('lookups')->onDelete('restrict');

                // Um usuário pode ter apenas um papel por documento
                $table->unique(['doc_id', 'user_id']);

                // Índices para queries performáticas
                $table->index(['user_id', 'link_type_lookup_id']);
                $table->index(['doc_id', 'link_type_lookup_id']);
                $table->index(['user_id', 'created_at']);
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('doc_users');
    }
};
