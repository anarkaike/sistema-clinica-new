<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;
use Laravel\Sanctum\Sanctum;

class BusinessUpdateColorsTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        // Mock authentication
        $user = User::factory()->create();
        Sanctum::actingAs($user);
    }

    public function test_can_update_business_colors_with_nested_properties()
    {
        // 1. Create a business
        $business = Business::factory()->create([
            'colors' => [
                'primary' => '#000000',
                'bgLogin' => [
                    'gradient' => [],
                    'opacity' => 90,
                    'blendMode' => 'normal'
                ]
            ]
        ]);

        // 2. Define payload with new opacity and blendMode
        $payload = [
            'colors' => [
                'primary' => '#000000',
                'bgLogin' => [
                    'gradient' => [['color' => '#ffffff', 'position' => 0]],
                    'opacity' => 50,
                    'blendMode' => 'overlay'
                ]
            ]
        ];

        // 3. Send PUT request with X-Business-Id header for tenant context
        $response = $this->withHeader('X-Business-Id', (string) $business->business_id)
            ->putJson("/api/v1/businesses/{$business->business_id}", $payload);

        // 4. Assert response
        $response->assertStatus(200);

        // 5. Verify database
        $business->refresh();
        
        $this->assertEquals(50, $business->colors['bgLogin']['opacity']);
        $this->assertEquals('overlay', $business->colors['bgLogin']['blendMode']);
        $this->assertCount(1, $business->colors['bgLogin']['gradient']);
    }

    public function test_partial_update_preserves_other_colors()
    {
        // 1. Create business with existing colors
        $business = Business::factory()->create([
            'colors' => [
                'brand' => '#ff0000',
                'bgLogin' => [
                    'opacity' => 90
                ]
            ]
        ]);

        // 2. Update ONLY bgLogin (simulating what frontend sends - frontend sends full object usually, but let's test partial)
        // Note: The controller implementation replaces the key entirely.
        // So if we send colors['bgLogin'], it replaces colors['bgLogin'].
        // It should preserve colors['brand'] because it's a different key.
        
        $payload = [
            'colors' => [
                'bgLogin' => [
                    'opacity' => 50,
                    'blendMode' => 'multiply'
                ]
            ]
        ];

        $response = $this->withHeader('X-Business-Id', (string) $business->business_id)
            ->putJson("/api/v1/businesses/{$business->business_id}", $payload);

        $response->assertStatus(200);
        $business->refresh();

        // Check if bgLogin updated
        $this->assertEquals(50, $business->colors['bgLogin']['opacity']);
        $this->assertEquals('multiply', $business->colors['bgLogin']['blendMode']);
        
        // Check if brand is preserved
        $this->assertEquals('#ff0000', $business->colors['brand']);
    }
}
