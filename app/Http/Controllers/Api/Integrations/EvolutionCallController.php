<?php

namespace App\Http\Controllers\Api\Integrations;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use App\Services\Integrations\EvolutionApi;
use App\Http\Requests\Integrations\Evolution\Call\CallOfferRequest;

class EvolutionCallController extends Controller
{
    public function offer(CallOfferRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->only(['number', 'isVideo', 'callDuration']);
        return response()->json($api->callOffer($instance, $body));
    }
}
