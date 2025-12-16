<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class UploadControllerTest extends TestCase
{
    use RefreshDatabase;

    public function test_unauthenticated_cannot_upload()
    {
        $file = UploadedFile::fake()->image('logo.png', 100, 100);
        $res = $this->postJson('/api/v1/uploads', ['file' => $file]);
        $res->assertStatus(401);
    }

    public function test_authenticated_upload_to_s3()
    {
        Storage::fake('s3');
        $user = User::factory()->create();
        $file = UploadedFile::fake()->image('logo.png', 100, 100);
        $res = $this->actingAs($user, 'sanctum')
            ->withHeader('X-Business-Id', 1)
            ->postJson('/api/v1/uploads', ['file' => $file]);
        $res->assertStatus(200);
        $res->assertJsonStructure(['message', 'path', 'url']);
        $path = $res->json('path');
        Storage::disk('s3')->assertExists($path);
    }
}
