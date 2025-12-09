<?php

namespace App\Http\Controllers\Api\Integrations;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\DB;
use App\Services\Integrations\EvolutionApi;
use App\Http\Requests\Integrations\Evolution\Upload\UploadMediaFileRequest;
use App\Http\Requests\Integrations\Evolution\Upload\UploadPtvFileRequest;

class EvolutionUploadController extends Controller
{
    /**
     * Envia mídia via arquivo (multipart/form-data) para Evolution API.
     * Campos: business_id, instance, number; arquivo em form field "file".
     */
    public function media(UploadMediaFileRequest $request)
    {
        $validated = $request->validate([
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'number' => ['required','string'],
            'file' => ['required','file'],
        ]);
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $number = (string)$validated['number'];

        $file = $request->file('file');
        $api = new EvolutionApi($businessId);

        $form = [
            'number' => $number,
        ];

        if ($file) {
            $form['filePath'] = $file->getPathname();
            $form['fileName'] = $file->getClientOriginalName();
        }

        $res = $api->messageSendMediaFile($instance, $form);

        $externalId = (string)($res['key']['id'] ?? $res['message']['key']['id'] ?? '');
        DB::table('integration_messages')->updateOrInsert(
            ['provider' => 'evolution', 'external_id' => $externalId],
            [
                'business_id' => $businessId,
                'channel' => 'whatsapp',
                'direction' => 'outbound',
                'to' => $number,
                'content' => json_encode(['fileName' => $form['fileName'] ?? null]),
                'status' => (string)($res['status'] ?? 'unknown'),
                'meta' => json_encode(['raw' => $res]),
            ]
        );

        return response()->json($res);
    }

    /**
     * Envia PTV via arquivo (multipart/form-data) para Evolution API.
     * Campos: business_id, instance, number; arquivo em form field "file".
     */
    public function ptv(UploadPtvFileRequest $request)
    {
        $validated = $request->validate([
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'number' => ['required','string'],
            'file' => ['required','file'],
        ]);
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $number = (string)$validated['number'];

        $file = $request->file('file');
        $api = new EvolutionApi($businessId);

        $form = [
            'number' => $number,
        ];

        if ($file) {
            $form['filePath'] = $file->getPathname();
            $form['fileName'] = $file->getClientOriginalName();
        }

        $res = $api->messageSendPtvFile($instance, $form);

        $externalId = (string)($res['key']['id'] ?? $res['message']['key']['id'] ?? '');
        DB::table('integration_messages')->updateOrInsert(
            ['provider' => 'evolution', 'external_id' => $externalId],
            [
                'business_id' => $businessId,
                'channel' => 'whatsapp',
                'direction' => 'outbound',
                'to' => $number,
                'content' => json_encode(['fileName' => $form['fileName'] ?? null, 'ptv' => true]),
                'status' => (string)($res['status'] ?? 'unknown'),
                'meta' => json_encode(['raw' => $res]),
            ]
        );

        return response()->json($res);
    }
}
