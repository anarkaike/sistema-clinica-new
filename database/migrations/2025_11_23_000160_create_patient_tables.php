<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public $withinTransaction = false;

    public function up(): void
    {
        if (! Schema::hasTable('anamnesis_questions')) {
            Schema::create('anamnesis_questions', function (Blueprint $table) {
                $table->bigIncrements('anamnesis_question_id');
                $table->unsignedBigInteger('market_vertical_id')->nullable();
                $table->unsignedBigInteger('created_by_business_id')->nullable();
                $table->unsignedBigInteger('created_by_business_unit_id')->nullable();
                $table->text('question_text');
                $table->string('question_type', 50);
                $table->json('options')->nullable();
                $table->integer('display_order')->default(0);
                $table->boolean('is_required')->default(false);
                $table->boolean('is_active')->default(true);
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->softDeletes();
                $table->unsignedBigInteger('deleted_by')->nullable();
                $table->foreign('market_vertical_id')->references('market_vertical_id')->on('market_verticals');
                $table->foreign('created_by_business_id')->references('business_id')->on('businesses');
                $table->foreign('created_by_business_unit_id')->references('business_unit_id')->on('business_units');
            });
        }

        if (! Schema::hasTable('anamnesis_question_scopes')) {
            Schema::create('anamnesis_question_scopes', function (Blueprint $table) {
                $table->bigIncrements('scope_id');
                $table->unsignedBigInteger('question_id');
                $table->unsignedBigInteger('business_id');
                $table->unsignedBigInteger('business_unit_id')->nullable();
                $table->text('question_text_custom')->nullable();
                $table->json('options_custom')->nullable();
                $table->boolean('is_required_custom')->nullable();
                $table->integer('display_order')->default(0);
                $table->boolean('is_active')->default(true);
                $table->timestamp('created_at')->useCurrent();
                $table->timestamp('updated_at')->nullable();
                $table->string('question_type_custom')->nullable();
                $table->foreign('question_id')->references('anamnesis_question_id')->on('anamnesis_questions');
                $table->foreign('business_id')->references('business_id')->on('businesses');
                $table->foreign('business_unit_id')->references('business_unit_id')->on('business_units');
            });
        }

        if (! Schema::hasTable('anamnesis_answers')) {
            Schema::create('anamnesis_answers', function (Blueprint $table) {
                $table->bigIncrements('anamnesis_answer_id');
                $table->unsignedBigInteger('business_id');
                $table->unsignedBigInteger('user_patient_id');
                $table->unsignedBigInteger('anamnesis_question_id');
                $table->text('answer_value');
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->softDeletes();
                $table->unsignedBigInteger('deleted_by')->nullable();
                $table->unique(['user_patient_id', 'anamnesis_question_id']);
                $table->foreign('business_id')->references('business_id')->on('businesses');
                $table->foreign('user_patient_id')->references('user_patient_id')->on('user_patients');
                $table->foreign('anamnesis_question_id')->references('anamnesis_question_id')->on('anamnesis_questions');
            });
        }

        if (! Schema::hasTable('patient_feedbacks')) {
            Schema::create('patient_feedbacks', function (Blueprint $table) {
                $table->bigIncrements('patient_feedback_id');
                $table->unsignedBigInteger('business_id');
                $table->unsignedBigInteger('business_unit_id');
                $table->unsignedBigInteger('appointment_id')->nullable();
                $table->unsignedBigInteger('user_patient_id');
                $table->integer('rating')->nullable();
                $table->text('comment')->nullable();
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->softDeletes();
                $table->unsignedBigInteger('deleted_by')->nullable();
                $table->foreign('business_id')->references('business_id')->on('businesses');
                $table->foreign('business_unit_id')->references('business_unit_id')->on('business_units');
                $table->foreign('appointment_id')->references('appointment_id')->on('appointments');
                $table->foreign('user_patient_id')->references('user_patient_id')->on('user_patients');
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('patient_feedbacks');
        Schema::dropIfExists('anamnesis_answers');
        Schema::dropIfExists('anamnesis_question_scopes');
        Schema::dropIfExists('anamnesis_questions');
    }
};
