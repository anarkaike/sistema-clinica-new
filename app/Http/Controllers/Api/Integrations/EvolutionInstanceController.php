<?php

namespace App\Http\Controllers\Api\Integrations;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use App\Services\Integrations\EvolutionApi;
use App\Http\Requests\Integrations\Evolution\Instance\InstanceCreateRequest;
use App\Http\Requests\Integrations\Evolution\Instance\InstanceFetchRequest;
use App\Http\Requests\Integrations\Evolution\Instance\InstanceConnectRequest;
use App\Http\Requests\Integrations\Evolution\Instance\InstanceRestartRequest;
use App\Http\Requests\Integrations\Evolution\Instance\InstanceSetPresenceRequest;
use App\Http\Requests\Integrations\Evolution\Instance\InstanceConnectionStateRequest;
use App\Http\Requests\Integrations\Evolution\Instance\InstanceLogoutRequest;
use App\Http\Requests\Integrations\Evolution\Instance\InstanceDeleteRequest;

class EvolutionInstanceController extends Controller
{
    public function create(InstanceCreateRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $api = new EvolutionApi($businessId);
        $payload = $request->all();
        return response()->json($api->instanceCreate($payload));
    }

    public function fetch(InstanceFetchRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $api = new EvolutionApi($businessId);
        $query = $request->only(['instanceName', 'instanceId']);
        return response()->json($api->instanceFetch($query));
    }

    public function connect(InstanceConnectRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $query = $request->only(['number']);
        return response()->json($api->instanceConnect($instance, $query));
    }

    public function restart(InstanceRestartRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        return response()->json($api->instanceRestart($instance));
    }

    public function setPresence(InstanceSetPresenceRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->only(['presence']);
        return response()->json($api->instanceSetPresence($instance, $body));
    }

    public function connectionState(InstanceConnectionStateRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        return response()->json($api->instanceConnectionState($instance));
    }

    public function logout(InstanceLogoutRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        return response()->json($api->instanceLogout($instance));
    }

    public function delete(InstanceDeleteRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        return response()->json($api->instanceDelete($instance));
    }
}
