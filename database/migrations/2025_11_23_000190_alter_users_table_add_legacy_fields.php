<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public $withinTransaction = false;

    public function up(): void
    {
        if (! Schema::hasTable('users')) {
            return;
        }

        $this->addColumnIfMissing('full_name', fn (Blueprint $table) => $table->string('full_name')->nullable());
        $this->addColumnIfMissing('cpf', fn (Blueprint $table) => $table->string('cpf', 14)->nullable()->unique('users_cpf_unique'));
        $this->addColumnIfMissing('phone', fn (Blueprint $table) => $table->string('phone', 20)->nullable());
        $this->addColumnIfMissing('birth_date', fn (Blueprint $table) => $table->date('birth_date')->nullable());
        $this->addColumnIfMissing('avatar_url', fn (Blueprint $table) => $table->string('avatar_url')->nullable());
        $this->addColumnIfMissing('last_login_at', fn (Blueprint $table) => $table->timestamp('last_login_at')->nullable());
        $this->addColumnIfMissing('is_active', fn (Blueprint $table) => $table->boolean('is_active')->default(true));
        $this->addColumnIfMissing('force_clear_cache', fn (Blueprint $table) => $table->boolean('force_clear_cache')->default(false));
        $this->addColumnIfMissing('created_by', fn (Blueprint $table) => $table->unsignedBigInteger('created_by')->nullable());
        $this->addColumnIfMissing('updated_by', fn (Blueprint $table) => $table->unsignedBigInteger('updated_by')->nullable());
        $this->addColumnIfMissing('auth_user_id', fn (Blueprint $table) => $table->uuid('auth_user_id')->nullable()->unique('users_auth_user_id_unique'));
        $this->addColumnIfMissing('deleted_at', fn (Blueprint $table) => $table->softDeletes());
        $this->addColumnIfMissing('deleted_by', fn (Blueprint $table) => $table->unsignedBigInteger('deleted_by')->nullable());
    }

    public function down(): void
    {
        if (! Schema::hasTable('users')) {
            return;
        }

        $this->dropColumnIfExists('deleted_by', fn (Blueprint $table) => $table->dropColumn('deleted_by'));
        $this->dropColumnIfExists('deleted_at', fn (Blueprint $table) => $table->dropSoftDeletes());
        $this->dropColumnIfExists('auth_user_id', fn (Blueprint $table) => $table->dropColumn('auth_user_id'));
        $this->dropColumnIfExists('updated_by', fn (Blueprint $table) => $table->dropColumn('updated_by'));
        $this->dropColumnIfExists('created_by', fn (Blueprint $table) => $table->dropColumn('created_by'));
        $this->dropColumnIfExists('force_clear_cache', fn (Blueprint $table) => $table->dropColumn('force_clear_cache'));
        $this->dropColumnIfExists('is_active', fn (Blueprint $table) => $table->dropColumn('is_active'));
        $this->dropColumnIfExists('last_login_at', fn (Blueprint $table) => $table->dropColumn('last_login_at'));
        $this->dropColumnIfExists('avatar_url', fn (Blueprint $table) => $table->dropColumn('avatar_url'));
        $this->dropColumnIfExists('birth_date', fn (Blueprint $table) => $table->dropColumn('birth_date'));
        $this->dropColumnIfExists('phone', fn (Blueprint $table) => $table->dropColumn('phone'));
        $this->dropColumnIfExists('cpf', fn (Blueprint $table) => $table->dropUnique('users_cpf_unique'));
        $this->dropColumnIfExists('cpf', fn (Blueprint $table) => $table->dropColumn('cpf'));
        $this->dropColumnIfExists('full_name', fn (Blueprint $table) => $table->dropColumn('full_name'));
    }

    private function addColumnIfMissing(string $column, callable $callback): void
    {
        if (Schema::hasColumn('users', $column)) {
            return;
        }

        Schema::table('users', function (Blueprint $table) use ($callback) {
            $callback($table);
        });
    }

    private function dropColumnIfExists(string $column, callable $callback): void
    {
        if (! Schema::hasColumn('users', $column)) {
            return;
        }

        Schema::table('users', function (Blueprint $table) use ($callback) {
            $callback($table);
        });
    }
};
