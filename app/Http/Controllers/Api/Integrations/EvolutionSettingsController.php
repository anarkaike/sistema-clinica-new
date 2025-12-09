<?php

namespace App\Http\Controllers\Api\Integrations;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use App\Services\Integrations\EvolutionApi;
use App\Http\Requests\Integrations\Evolution\Settings\SettingsSetRequest;
use App\Http\Requests\Integrations\Evolution\Settings\SettingsFindRequest;

class EvolutionSettingsController extends Controller
{
    public function set(SettingsSetRequest $request)
    {
        $validated = $request->validate([
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'rejectCall' => ['nullable','boolean'],
            'msgCall' => ['nullable','string'],
            'groupsIgnore' => ['nullable','boolean'],
            'alwaysOnline' => ['nullable','boolean'],
            'readMessages' => ['nullable','boolean'],
            'syncFullHistory' => ['nullable','boolean'],
            'readStatus' => ['nullable','boolean'],
        ]);
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->all();
        return response()->json($api->settingsSet($instance, $body));
    }

    public function find(SettingsFindRequest $request)
    {
        $validated = $request->validate([
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
        ]);
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        return response()->json($api->settingsFind($instance));
    }
}
