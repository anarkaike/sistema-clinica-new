<?php

namespace App\Http\Controllers\Api\Integrations;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use App\Services\Integrations\EvolutionApi;
use App\Http\Requests\Integrations\Evolution\Template\TemplateCreateRequest;
use App\Http\Requests\Integrations\Evolution\Template\TemplateFindRequest;

class EvolutionTemplateController extends Controller
{
    /**
     * Cria template do Cloud API via Evolution.
     * Campos: name, category, allowCategoryChange, language, components.
     */
    public function create(TemplateCreateRequest $request)
    {
        $validated = $request->validate([
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'name' => ['required','string'],
            'category' => ['required','string','in:AUTHENTICATION,MARKETING,UTILITY'],
            'allowCategoryChange' => ['nullable','boolean'],
            'language' => ['required','string'],
            'components' => ['nullable','array'],
        ]);
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];

        $api = new EvolutionApi($businessId);
        $payload = $validated;
        $res = $api->templateCreate($instance, $payload);
        return response()->json($res);
    }

    /**
     * Lista templates do Cloud API via Evolution.
     */
    public function find(TemplateFindRequest $request)
    {
        $validated = $request->validate([
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
        ]);
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];

        $api = new EvolutionApi($businessId);
        $res = $api->templateFind($instance);
        return response()->json($res);
    }
}
