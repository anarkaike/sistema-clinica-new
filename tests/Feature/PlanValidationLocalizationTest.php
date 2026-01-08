<?php

namespace Tests\Feature;

use App\Http\Requests\PlanRequest;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Validator;
use Tests\TestCase;

class PlanValidationLocalizationTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_validation_messages_localized_pt_br()
    {
        \Illuminate\Support\Facades\App::setLocale('pt_BR');
        $request = new PlanRequest;
        $rules = array_merge($request->commonRules(), $request->storeRules());
        $validator = Validator::make([], $rules);
        $msg = $validator->errors()->first('name');
        $this->assertStringContainsString('Nome', $msg);
    }

    public function test_validation_messages_localized_en()
    {
        \Illuminate\Support\Facades\App::setLocale('en');
        $request = new PlanRequest;
        $rules = array_merge($request->commonRules(), $request->storeRules());
        $validator = Validator::make([], $rules);
        $msg = $validator->errors()->first('name');
        $this->assertStringContainsString('Name', $msg);
    }
}
