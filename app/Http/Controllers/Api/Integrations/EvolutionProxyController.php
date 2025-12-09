<?php

namespace App\Http\Controllers\Api\Integrations;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use App\Services\Integrations\EvolutionApi;
use App\Http\Requests\Integrations\Evolution\Proxy\ProxySetRequest;
use App\Http\Requests\Integrations\Evolution\Proxy\ProxyFindRequest;

class EvolutionProxyController extends Controller
{
    public function set(ProxySetRequest $request)
    {
        $validated = $request->validate([
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'enabled' => ['nullable','boolean'],
            'host' => ['nullable','string'],
            'port' => ['nullable','string'],
            'protocol' => ['nullable','string'],
            'username' => ['nullable','string'],
            'password' => ['nullable','string'],
        ]);
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->all();
        return response()->json($api->proxySet($instance, $body));
    }

    public function find(ProxyFindRequest $request)
    {
        $validated = $request->validate([
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
        ]);
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        return response()->json($api->proxyFind($instance));
    }
}
