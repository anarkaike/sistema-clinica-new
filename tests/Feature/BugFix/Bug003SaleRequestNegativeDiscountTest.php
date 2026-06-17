<?php

namespace Tests\Feature\BugFix;

use App\Domain\Finance\ValueObjects\PaymentMethod;
use App\Http\Requests\SaleRequest;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Service;
use App\Models\User;
use App\Models\UserPatient;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Tests\TestCase;

class Bug003SaleRequestNegativeDiscountTest extends TestCase
{
    use RefreshDatabase;

    protected function getSaleRequestValidator(array $data): array
    {
        $saleRequest = new SaleRequest();
        $rules = $saleRequest->commonRules();

        return Validator::make($data, $rules)->errors()->all();
    }

    public function test_sale_request_rejects_negative_discount(): void
    {
        $business = Business::factory()->create();
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);
        $service = Service::factory()->create(['business_id' => $business->business_id]);

        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'total_amount' => 100.00,
            'discount_amount' => -10.00,
            'final_amount' => 110.00,
            'payment_method' => PaymentMethod::Credit,
            'items' => [
                [
                    'service_id' => $service->service_id,
                    'quantity' => 1,
                    'unit_price' => 100.00,
                    'total_price' => 100.00,
                ],
            ],
        ];

        $errors = $this->getSaleRequestValidator($data);

        $this->assertNotEmpty($errors);
        $this->assertTrue(collect($errors)->filter(fn ($e) => str_contains($e, 'discount'))->count() > 0);
    }

    public function test_sale_request_rejects_discount_greater_than_total(): void
    {
        $business = Business::factory()->create();
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);
        $service = Service::factory()->create(['business_id' => $business->business_id]);

        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'total_amount' => 100.00,
            'discount_amount' => 150.00,
            'final_amount' => -50.00,
            'payment_method' => PaymentMethod::Credit,
            'items' => [
                [
                    'service_id' => $service->service_id,
                    'quantity' => 1,
                    'unit_price' => 100.00,
                    'total_price' => 100.00,
                ],
            ],
        ];

        $errors = $this->getSaleRequestValidator($data);

        $this->assertNotEmpty($errors);
    }

    public function test_sale_request_accepts_valid_discount(): void
    {
        $business = Business::factory()->create();
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);
        $service = Service::factory()->create(['business_id' => $business->business_id]);

        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'total_amount' => 100.00,
            'discount_amount' => 10.00,
            'final_amount' => 90.00,
            'payment_method' => PaymentMethod::Credit,
            'items' => [
                [
                    'service_id' => $service->service_id,
                    'quantity' => 1,
                    'unit_price' => 100.00,
                    'total_price' => 100.00,
                ],
            ],
        ];

        $errors = $this->getSaleRequestValidator($data);

        $this->assertEmpty($errors);
    }
}
