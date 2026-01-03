<?php

namespace App\Http\Controllers\Test;

use App\Http\Controllers\Controller;
use App\Models\Business;
use Illuminate\Http\Request;

/**
 * Controller para operações de teste E2E (business)
 *
 * ATENÇÃO: Este controller só deve estar disponível em ambiente local/testing.
 */
class TestBusinessController extends Controller
{
    public function createBusiness(Request $request)
    {
        if (! app()->environment(['testing', 'local'])) {
            abort(404);
        }

        $validated = $request->validate([
            'name' => ['nullable', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255'],
            'domain' => ['nullable', 'string', 'max:255'],
            'market_vertical_id' => ['nullable', 'integer'],
        ]);

        // Ensure a MarketVertical exists
        $mv = \App\Models\MarketVertical::first() ?? \App\Models\MarketVertical::factory()->create();

        $business = \App\Models\Business::factory()->create([
            'name' => $validated['name'] ?? null,
            'slug' => $validated['slug'] ?? null,
            'domain' => $validated['domain'] ?? null,
            'market_vertical_id' => $validated['market_vertical_id'] ?? $mv->market_vertical_id,
        ]);

        return response()->json([
            'business_id' => $business->business_id,
            'name' => $business->name,
            'slug' => $business->slug,
            'domain' => $business->domain,
        ]);
    }

    public function deleteBusinessById(Request $request, int $id)
    {
        if (! app()->environment(['testing', 'local'])) {
            abort(404);
        }

        $business = Business::query()->where('business_id', $id)->first();
        if (! $business) {
            return response()->json([
                'success' => true,
                'message' => 'Business não encontrado',
            ]);
        }

        $business->forceDelete();

        return response()->json([
            'success' => true,
            'message' => 'Business deletado com sucesso',
            'business_id' => $id,
        ]);
    }
}

