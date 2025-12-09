<?php

namespace App\Http\Controllers\Api\Integrations;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use App\Services\Integrations\EvolutionApi;

class EvolutionInfoController extends Controller
{
    public function info(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $api = new EvolutionApi($businessId);
        return response()->json($api->info());
    }

    public function metrics(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $username = (string)$request->input('username');
        $password = (string)$request->input('password');
        $api = new EvolutionApi($businessId);
        return response()->json($api->metrics($username, $password));
    }
}

