<?php

namespace App\Http\Controllers\Api\Integrations;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use App\Services\Integrations\EvolutionApi;

class EvolutionLabelController extends Controller
{
    public function findLabels(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        return response()->json($api->labelFindLabels($instance));
    }

    public function handleLabel(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $body = $request->only(['number', 'labelId', 'action']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->labelHandleLabel($instance, $body));
    }
}

