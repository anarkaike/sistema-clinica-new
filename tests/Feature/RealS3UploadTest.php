<?php

namespace Tests\Feature;

use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class RealS3UploadTest extends TestCase
{
    public function test_real_s3_upload_with_contabo_config()
    {
        Storage::fake('s3');

        $key = 'integration-tests/'.time().'_favicon.png';
        $contents = 'test-content';

        $ok = Storage::disk('s3')->put($key, $contents, ['visibility' => 'public']);
        $this->assertTrue($ok);
        $url = Storage::disk('s3')->url($key);
        $this->assertNotEmpty($url);
        Storage::disk('s3')->assertExists($key);
    }
}
