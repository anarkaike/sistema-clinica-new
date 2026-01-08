<?php

namespace Tests\Unit\Models;

use App\Models\ApiKey;
use App\Models\Business;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Crypt;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class ApiKeyTest extends TestCase
{
    use RefreshesPostgresDatabase;

    #[Test]
    public function it_decrypts_the_secret_hash_correctly()
    {
        $plainSecret = 'test_secret_key_123';
        $encryptedSecret = Crypt::encryptString($plainSecret);

        $apiKey = ApiKey::factory()->make([
            'secret_hash' => $encryptedSecret,
        ]);

        $this->assertEquals($plainSecret, $apiKey->getDecryptedSecretAttribute());
    }

    #[Test]
    public function it_returns_null_if_secret_hash_is_empty()
    {
        $apiKey = ApiKey::factory()->make([
            'secret_hash' => null,
        ]);

        $this->assertNull($apiKey->getDecryptedSecretAttribute());
    }

    #[Test]
    public function it_belongs_to_a_business()
    {
        $business = Business::factory()->create();
        $apiKey = ApiKey::factory()->create(['business_id' => $business->business_id]);

        $this->assertInstanceOf(Business::class, $apiKey->business);
        $this->assertEquals($business->business_id, $apiKey->business->business_id);
    }

    #[Test]
    public function it_applies_tenant_owned_scope_correctly()
    {
        $business1 = Business::factory()->create();
        $business2 = Business::factory()->create();

        ApiKey::factory()->count(3)->create(['business_id' => $business1->business_id]);
        ApiKey::factory()->count(2)->create(['business_id' => $business2->business_id]);

        $this->assertEquals(3, ApiKey::forBusiness($business1->business_id)->count());
        $this->assertEquals(2, ApiKey::forBusiness($business2->business_id)->count());
    }

    #[Test]
    public function it_returns_null_if_decryption_fails()
    {
        // Simula um secret_hash que não pode ser descriptografado
        $apiKey = ApiKey::factory()->make([
            'secret_hash' => 'invalid_encrypted_string',
        ]);

        $this->assertNull($apiKey->getDecryptedSecretAttribute());
    }
}
