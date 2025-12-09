<?php

namespace App\Http\Controllers\Api\Integrations;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use App\Services\Integrations\EvolutionApi;
use App\Http\Requests\Integrations\Evolution\Info\InfoRequest;
use App\Http\Requests\Integrations\Evolution\Info\MetricsRequest;

class EvolutionInfoController extends Controller
{
    public function info(InfoRequest $request)
    {
        $validated = $request->validate([
            'business_id' => ['required','integer'],
        ]);
        $businessId = (int)$validated['business_id'];
        $api = new EvolutionApi($businessId);
        return response()->json($api->info());
    }

    public function metrics(MetricsRequest $request)
    {
        $validated = $request->validate([
            'business_id' => ['required','integer'],
            'username' => ['required','string'],
            'password' => ['required','string'],
        ]);
        $businessId = (int)$validated['business_id'];
        $username = (string)$validated['username'];
        $password = (string)$validated['password'];
        $api = new EvolutionApi($businessId);
        return response()->json($api->metrics($username, $password));
    }
}
