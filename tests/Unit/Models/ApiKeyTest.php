<?php

namespace Tests\Unit\Models;

use App\Models\ApiKey;
use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Plan;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Crypt;
use Tests\TestCase;

class ApiKeyTest extends TestCase
{
    use RefreshDatabase;

    public function test_get_decrypted_secret_attribute_decrypts_valid_secret_hash(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $secret = 'test-secret-key-12345';
        $encrypted = Crypt::encryptString($secret);

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'secret_hash' => $encrypted,
        ]);

        $decrypted = $apiKey->decrypted_secret;

        $this->assertEquals($secret, $decrypted);
    }

    public function test_get_decrypted_secret_attribute_returns_null_for_empty_secret_hash(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        // Como secret_hash é NOT NULL no banco, vamos testar com string vazia
        // que também deve retornar null no método getDecryptedSecretAttribute
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
        ]);
        
        // Usar reflection para setar secret_hash como string vazia para testar o método
        $reflection = new \ReflectionClass($apiKey);
        $property = $reflection->getProperty('attributes');
        $property->setAccessible(true);
        $attributes = $property->getValue($apiKey);
        $attributes['secret_hash'] = '';
        $property->setValue($apiKey, $attributes);

        $decrypted = $apiKey->decrypted_secret;

        $this->assertNull($decrypted);
    }

    public function test_get_decrypted_secret_attribute_returns_null_for_old_bcrypt_key(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        // bcrypt hash (formato antigo)
        $bcryptHash = bcrypt('old-secret');

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'secret_hash' => $bcryptHash,
        ]);

        $decrypted = $apiKey->decrypted_secret;

        // Deve retornar null porque bcrypt não pode ser descriptografado com Crypt::decryptString
        $this->assertNull($decrypted);
    }

    public function test_get_decrypted_secret_attribute_handles_decryption_exceptions(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        // Hash inválido que causará exceção ao tentar descriptografar
        $invalidHash = 'invalid-encrypted-data';

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'secret_hash' => $invalidHash,
        ]);

        $decrypted = $apiKey->decrypted_secret;

        // Deve retornar null quando há exceção
        $this->assertNull($decrypted);
    }

    public function test_business_relationship_works_correctly(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $relatedBusiness = $apiKey->business;

        $this->assertInstanceOf(Business::class, $relatedBusiness);
        $this->assertEquals($business->business_id, $relatedBusiness->business_id);
    }

    public function test_casts_work_correctly(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $scopes = ['read', 'write'];
        $expiresAt = now()->addYear();

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'scopes' => $scopes,
            'expires_at' => $expiresAt,
        ]);

        $apiKey->refresh();

        // Verifica que scopes é um array
        $this->assertIsArray($apiKey->scopes);
        $this->assertEquals($scopes, $apiKey->scopes);

        // Verifica que expires_at é uma instância de Carbon/DateTime
        $this->assertInstanceOf(\Carbon\Carbon::class, $apiKey->expires_at);
        $this->assertEquals($expiresAt->format('Y-m-d H:i:s'), $apiKey->expires_at->format('Y-m-d H:i:s'));
    }
}
