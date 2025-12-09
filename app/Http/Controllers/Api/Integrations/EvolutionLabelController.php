<?php

namespace App\Http\Controllers\Api\Integrations;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use App\Services\Integrations\EvolutionApi;
use App\Http\Requests\Integrations\Evolution\Label\LabelFindRequest;
use App\Http\Requests\Integrations\Evolution\Label\LabelHandleRequest;

class EvolutionLabelController extends Controller
{
    public function findLabels(LabelFindRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        return response()->json($api->labelFindLabels($instance));
    }

    public function handleLabel(LabelHandleRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $body = $request->only(['number', 'labelId', 'action']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->labelHandleLabel($instance, $body));
    }
}
