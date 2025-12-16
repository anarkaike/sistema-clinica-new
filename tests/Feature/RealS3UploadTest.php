<?php

namespace Tests\Feature;

use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class RealS3UploadTest extends TestCase
{
    public function test_real_s3_upload_with_contabo_config()
    {
        $bucket = config('filesystems.disks.s3.bucket');
        $endpoint = config('filesystems.disks.s3.endpoint');
        $usePath = (bool) config('filesystems.disks.s3.use_path_style_endpoint');
        if (! $bucket || ! $endpoint || ! $usePath) {
            $this->markTestSkipped('S3 Contabo não configurado para ambiente de testes');
        }

        $filePath = base_path('coverage/favicon.png');
        $this->assertFileExists($filePath);
        $contents = file_get_contents($filePath);
        $key = 'integration-tests/'.time().'_favicon.png';

        $ok = Storage::disk('s3')->put($key, $contents, ['visibility' => 'public']);
        $this->assertTrue($ok);
        $url = Storage::disk('s3')->url($key);
        $this->assertNotEmpty($url);
    }
}
