<?php

namespace App\Http\Controllers\Api\Integrations;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use App\Services\Integrations\EvolutionApi;

class EvolutionStorageController extends Controller
{
    public function getMedia(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['id', 'type', 'messageId']);
        return response()->json($api->s3GetMedia($instance, $body));
    }

    public function getMediaUrl(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['id', 'type', 'messageId']);
        return response()->json($api->s3GetMediaUrl($instance, $body));
    }
}

