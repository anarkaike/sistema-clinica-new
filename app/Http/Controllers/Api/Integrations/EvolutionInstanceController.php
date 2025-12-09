<?php

namespace App\Http\Controllers\Api\Integrations;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use App\Services\Integrations\EvolutionApi;

class EvolutionInstanceController extends Controller
{
    public function create(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $api = new EvolutionApi($businessId);
        $payload = $request->all();
        return response()->json($api->instanceCreate($payload));
    }

    public function fetch(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $api = new EvolutionApi($businessId);
        $query = $request->only(['instanceName', 'instanceId']);
        return response()->json($api->instanceFetch($query));
    }

    public function connect(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $query = $request->only(['number']);
        return response()->json($api->instanceConnect($instance, $query));
    }

    public function restart(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        return response()->json($api->instanceRestart($instance));
    }

    public function setPresence(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['presence']);
        return response()->json($api->instanceSetPresence($instance, $body));
    }

    public function connectionState(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        return response()->json($api->instanceConnectionState($instance));
    }

    public function logout(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        return response()->json($api->instanceLogout($instance));
    }

    public function delete(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        return response()->json($api->instanceDelete($instance));
    }
}

