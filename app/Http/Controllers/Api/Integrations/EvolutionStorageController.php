<?php

namespace App\Http\Controllers\Api\Integrations;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use App\Services\Integrations\EvolutionApi;
use App\Http\Requests\Integrations\Evolution\Storage\StorageGetMediaUrlRequest;
use App\Http\Requests\Integrations\Evolution\Storage\StorageGetMediaRequest;

class EvolutionStorageController extends Controller
{
    public function getMedia(StorageGetMediaRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->only(['id', 'type', 'messageId']);
        return response()->json($api->s3GetMedia($instance, $body));
    }

    public function getMediaUrl(StorageGetMediaUrlRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->only(['id', 'type', 'messageId']);
        return response()->json($api->s3GetMediaUrl($instance, $body));
    }
}
