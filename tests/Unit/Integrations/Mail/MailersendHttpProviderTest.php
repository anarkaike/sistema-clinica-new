<?php

namespace Tests\Unit\Integrations\Mail;

use App\Domain\Integrations\Mail\Providers\MailersendHttpProvider;
use App\Domain\Integrations\Mail\ValueObjects\Attachment;
use App\Domain\Integrations\Mail\ValueObjects\EmailRecipient;
use App\Domain\Integrations\Mail\ValueObjects\PersonalizationData;
use App\Domain\Integrations\Mail\ValueObjects\SendEmailData;
use Illuminate\Http\Client\Factory as HttpFactory;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class MailersendHttpProviderTest extends TestCase
{
    private function makeProvider(): MailersendHttpProvider
    {
        return new MailersendHttpProvider(
            http: $this->app->make(HttpFactory::class),
            apiKey: 'test-api-key',
            baseUrl: 'https://api.mailersend.com/v1/',
            timeoutSeconds: 5,
        );
    }

    public function test_send_email_successfully(): void
    {
        Http::fake([
            'https://api.mailersend.com/v1/email' => Http::response(['message_id' => 'msg-id-123'], 202),
        ]);

        $provider = $this->makeProvider();
        $payload = new SendEmailData(
            from: new EmailRecipient('from@example.com', 'From Name'),
            to: [new EmailRecipient('to@example.com', 'To Name')],
            subject: 'Subject',
            text: 'Plain text',
            html: '<p>HTML</p>',
            cc: [new EmailRecipient('cc@example.com')],
            bcc: [new EmailRecipient('bcc@example.com')],
            replyTo: new EmailRecipient('reply@example.com'),
            tags: ['tag-1'],
            personalizations: [new PersonalizationData('to@example.com', ['var' => 'value'])],
            sendAt: now()->addHour()->timestamp,
            precedenceBulk: true,
            inReplyTo: 'thread',
            references: ['ref'],
            settings: ['track_opens' => true],
            headers: ['X-Test' => 'yes'],
            listUnsubscribe: ['mailto:unsubscribe@example.com'],
            attachments: [new Attachment('file.txt', base64_encode('demo'))],
        );

        $response = $provider->sendEmail($payload);

        $this->assertTrue($response->successful);
        $this->assertSame('msg-id-123', $response->messageId);

        Http::assertSent(function ($request) use ($payload) {
            $this->assertSame('Bearer test-api-key', $request->header('Authorization')[0]);
            $body = $request->data();
            $this->assertEquals('from@example.com', $body['from']['email']);
            $this->assertEquals('to@example.com', $body['to'][0]['email']);
            $this->assertEquals('Subject', $body['subject']);

            return true;
        });
    }

    public function test_send_email_handles_error_response(): void
    {
        Http::fake([
            'https://api.mailersend.com/v1/email' => Http::response(['error' => 'Invalid'], 422),
        ]);

        $provider = $this->makeProvider();
        $payload = new SendEmailData(
            from: new EmailRecipient('from@example.com'),
            to: [new EmailRecipient('to@example.com')],
        );

        $response = $provider->sendEmail($payload);

        $this->assertFalse($response->successful);
        $this->assertNull($response->messageId);
        $this->assertStringContainsString('Invalid', $response->error);
    }
}
