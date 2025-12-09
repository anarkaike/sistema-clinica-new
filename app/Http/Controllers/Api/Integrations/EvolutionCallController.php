<?php

namespace App\Http\Controllers\Api\Integrations;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use App\Services\Integrations\EvolutionApi;

class EvolutionCallController extends Controller
{
    public function offer(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['number', 'isVideo', 'callDuration']);
        return response()->json($api->callOffer($instance, $body));
    }
}

