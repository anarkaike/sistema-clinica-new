<?php

namespace Tests\Unit;

use App\Models\MercadoPagoTransaction;
use App\Models\MercadoPagoSubscription;
use Tests\TestCase;

class MercadoPagoModelTest extends TestCase
{
    public function test_can_instantiate_models()
    {
        $transaction = new MercadoPagoTransaction();
        $this->assertInstanceOf(MercadoPagoTransaction::class, $transaction);

        $subscription = new MercadoPagoSubscription();
        $this->assertInstanceOf(MercadoPagoSubscription::class, $subscription);
    }
}
