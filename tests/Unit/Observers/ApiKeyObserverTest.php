<?php

namespace Tests\Unit\Observers;

use App\Models\ApiKey;
use App\Models\Business;
use App\Observers\ApiKeyObserver;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Crypt;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class ApiKeyObserverTest extends TestCase
{
    use RefreshesPostgresDatabase;

    #[Test]
    public function it_generates_secret_hash_and_last_four_on_creating()
    {
        $business = Business::factory()->create();
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Test Key',
            'scopes' => ['read'],
        ]);

        $this->assertNotNull($apiKey->secret_hash);
        $this->assertNotNull($apiKey->last_four);
        $this->assertNull($apiKey->plain_secret); // plain_secret should be null after creation
        $this->assertEquals(4, strlen($apiKey->last_four));
        $this->assertEquals(strtoupper(substr(Crypt::decryptString($apiKey->secret_hash), -4)), $apiKey->last_four);
    }

    #[Test]
    public function it_does_not_overwrite_existing_secret_hash_on_creating()
    {
        $business = Business::factory()->create();
        $existingPlainSecret = 'existing_secret';
        $existingEncryptedSecret = Crypt::encryptString($existingPlainSecret);

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Test Key',
            'scopes' => ['read'],
            'secret_hash' => $existingEncryptedSecret,
            'last_four' => 'ABCD',
        ]);

        $this->assertEquals($existingEncryptedSecret, $apiKey->secret_hash);
        $this->assertEquals('ABCD', $apiKey->last_four);
        $this->assertNull($apiKey->plain_secret); // Should be null after creation
    }

    #[Test]
    public function it_removes_plain_secret_after_save()
    {
        $business = Business::factory()->create();
        $apiKey = ApiKey::factory()->make([
            'business_id' => $business->business_id,
            'name' => 'Test Key',
            'scopes' => ['read'],
        ]);

        // Simulate the 'creating' event by manually setting plain_secret before saving
        $plainSecret = \Illuminate\Support\Str::random(40);
        $apiKey->plain_secret = $plainSecret;
        $apiKey->secret_hash = Crypt::encryptString($plainSecret);
        $apiKey->last_four = strtoupper(substr($plainSecret, -4));

        $apiKey->save(); // This will trigger the 'created' event

        $this->assertNull($apiKey->plain_secret);
    }
}
