<?php

namespace App\Http\Controllers\Api\Webhooks;

use App\Http\Controllers\Controller;
use App\Services\Integrations\MercadoPago\DTOs\WebhookPayloadData;
use App\Services\Integrations\MercadoPago\MercadoPagoWebhookHandler;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class MercadoPagoWebhookController extends Controller
{
    public function __construct(
        protected MercadoPagoWebhookHandler $handler
    ) {}

    public function __invoke(Request $request): JsonResponse
    {
        Log::info('[MercadoPagoWebhook] Received webhook', [
            'type' => $request->input('type'),
            'action' => $request->input('action'),
            'ip' => $request->ip(),
        ]);

        // Validate signature if configured
        $signature = $request->header('x-signature');
        $requestId = $request->header('x-request-id');

        if ($signature && $requestId) {
            $isValid = $this->handler->validateSignature(
                $request->getContent(),
                $signature,
                $requestId
            );

            if (! $isValid) {
                Log::warning('[MercadoPagoWebhook] Invalid signature', [
                    'ip' => $request->ip(),
                ]);

                return response()->json([
                    'error' => 'Invalid signature',
                ], 401);
            }
        }

        try {
            $payload = WebhookPayloadData::fromRequest($request->all());
            $result = $this->handler->handle($payload);

            return response()->json($result);

        } catch (\Throwable $e) {
            fwrite(STDERR, "Exception caught in MercadoPagoWebhookController: " . $e->getMessage() . "\n" . $e->getTraceAsString() . "\n");
            Log::error('[MercadoPagoWebhook] Error processing webhook', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);

            return response()->json([
                'error' => 'Internal server error',
            ], 500);
        }
    }
}
