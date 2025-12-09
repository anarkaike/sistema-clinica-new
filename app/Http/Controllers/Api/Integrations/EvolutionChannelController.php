<?php

namespace App\Http\Controllers\Api\Integrations;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\DB;
use App\Services\Integrations\EvolutionApi;
use App\Http\Requests\Integrations\Evolution\Channel\ChannelSendTemplateRequest;

class EvolutionChannelController extends Controller
{
    public function sendTemplate(ChannelSendTemplateRequest $request)
    {
        $validated = $request->validate([
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'number' => ['required','string'],
            'name' => ['required','string'],
            'language' => ['required','string'],
            'components' => ['required','array','min:1'],
            'webhookUrl' => ['nullable','string'],
        ]);
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->only(['number', 'name', 'language', 'components', 'webhookUrl']);
        $res = $api->messageSendTemplate($instance, $body);

        $externalId = (string)($res['key']['id'] ?? $res['message']['key']['id'] ?? '');
        DB::table('integration_messages')->updateOrInsert(
            ['provider' => 'evolution', 'external_id' => $externalId],
            [
                'business_id' => $businessId,
                'channel' => 'whatsapp',
                'direction' => 'outbound',
                'to' => (string)$body['number'],
                'content' => json_encode(['template' => $body['name'] ?? null, 'components' => $body['components'] ?? []]),
                'status' => (string)($res['status'] ?? 'unknown'),
                'meta' => json_encode(['raw' => $res]),
            ]
        );

        return response()->json($res);
    }
}
