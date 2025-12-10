<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use Illuminate\Support\Facades\Validator;
use App\Http\Requests\PlanRequest;

class PlanValidationLocalizationTest extends TestCase
{
    use RefreshDatabase;

    public function test_validation_messages_localized_pt_br()
    {
        \Illuminate\Support\Facades\App::setLocale('pt_BR');
        $request = new PlanRequest();
        $rules = array_merge($request->commonRules(), $request->storeRules());
        $validator = Validator::make([], $rules);
        $msg = $validator->errors()->first('name');
        $this->assertStringContainsString('Nome', $msg);
    }

    public function test_validation_messages_localized_en()
    {
        \Illuminate\Support\Facades\App::setLocale('en');
        $request = new PlanRequest();
        $rules = array_merge($request->commonRules(), $request->storeRules());
        $validator = Validator::make([], $rules);
        $msg = $validator->errors()->first('name');
        $this->assertStringContainsString('Name', $msg);
    }
}
