<?php

namespace Tests\Feature;

use App\Models\User;
use App\Services\UploadService;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Mockery;
use Tests\TestCase;

class UploadControllerTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function tearDown(): void
    {
        app()->forgetInstance(UploadService::class);
        parent::tearDown();
    }

    public function test_unauthenticated_cannot_upload()
    {
        $file = UploadedFile::fake()->image('logo.png', 100, 100);
        $res = $this->postJson('/api/v1/uploads', ['file' => $file]);
        $res->assertStatus(401);
    }

    public function test_authenticated_upload_to_s3()
    {
        Storage::fake('s3');
        config(['filesystems.disks.s3.url' => 'https://example.test']);

        app()->instance(UploadService::class, new UploadService());

        $user = User::factory()->create();
        $file = UploadedFile::fake()->image('logo.png', 100, 100);

        $res = $this->actingAs($user, 'sanctum')
            ->withHeader('X-Business-Id', 1)
            ->postJson('/api/v1/uploads', ['file' => $file]);

        $res->assertOk()
            ->assertJsonStructure([
                'success',
                'message',
                'data' => ['path', 'url', 'signed_url'],
            ])
            ->assertJson(['success' => true]);

        $path = data_get($res->json(), 'data.path');
        Storage::disk('s3')->assertExists($path);
    }

    public function test_authenticated_user_can_sign_upload()
    {
        $user = User::factory()->create();

        $mock = Mockery::mock(UploadService::class);
        $mock->shouldReceive('generateSignedUrl')
            ->once()
            ->with('uploads/file.png', null, 30)
            ->andReturn('signed-url');

        app()->instance(UploadService::class, $mock);

        $res = $this->actingAs($user, 'sanctum')
            ->withHeader('X-Business-Id', 1)
            ->postJson('/api/v1/uploads/sign', [
                'path' => 'uploads/file.png',
                'expires_minutes' => 30,
            ]);

        $res->assertOk()
            ->assertJson([
                'success' => true,
                'data' => ['signed_url' => 'signed-url'],
            ]);
    }
}
