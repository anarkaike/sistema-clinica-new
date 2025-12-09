<?php

namespace App\Http\Controllers\Api\Integrations;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use App\Services\Integrations\EvolutionApi;

class EvolutionTemplateController extends Controller
{
    /**
     * Cria template do Cloud API via Evolution.
     * Campos: name, category, allowCategoryChange, language, components.
     */
    public function create(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');

        $api = new EvolutionApi($businessId);
        $payload = $request->only(['name', 'category', 'allowCategoryChange', 'language', 'components']);
        $res = $api->templateCreate($instance, $payload);
        return response()->json($res);
    }

    /**
     * Lista templates do Cloud API via Evolution.
     */
    public function find(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');

        $api = new EvolutionApi($businessId);
        $res = $api->templateFind($instance);
        return response()->json($res);
    }
}

