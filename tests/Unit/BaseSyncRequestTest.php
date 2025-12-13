<?php

namespace Tests\Unit;

use App\Http\Requests\BaseSyncRequest;
use Illuminate\Support\Facades\Validator;
use Tests\TestCase;

class BaseSyncRequestTest extends TestCase
{
    private function getRules(): array
    {
        $req = new class extends BaseSyncRequest
        {
            protected bool $requireBusinessExists = false;
        };

        return $req->rules();
    }

    public function test_rules_include_business_and_dates()
    {
        $rules = $this->getRules();
        $this->assertArrayHasKey('business_id', $rules);
        $this->assertArrayHasKey('updated_since', $rules);
        $this->assertArrayHasKey('exclude_ids', $rules);
        $this->assertArrayHasKey('exclude_ids.*', $rules);
    }

    public function test_validation_passes_with_valid_payload()
    {
        $rules = $this->getRules();
        $data = [
            'business_id' => 1,
            'updated_since' => now()->toDateTimeString(),
            'exclude_ids' => [1, 2, 3],
        ];
        $v = Validator::make($data, $rules);
        $this->assertTrue($v->passes());
    }

    public function test_validation_fails_with_invalid_exclude_ids()
    {
        $rules = $this->getRules();
        $data = [
            'business_id' => 1,
            'exclude_ids' => ['a'],
        ];
        $v = Validator::make($data, $rules);
        $this->assertTrue($v->fails());
    }
}
