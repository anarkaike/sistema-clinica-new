<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class ServiceCategoriesController
{
    public function index()
    {
        $cats = DB::table('service_categories as sc')
            ->leftJoin('services as s', 's.service_categorie_id', '=', 'sc.service_categorie_id')
            ->select(
                'sc.service_categorie_id as id',
                'sc.name',
                'sc.is_active',
                DB::raw('COUNT(s.service_id) as count')
            )
            ->groupBy('sc.service_categorie_id', 'sc.name', 'sc.is_active')
            ->get();

        $services = DB::table('services')
            ->select('service_categorie_id as category_id', 'service_id as id', 'name', DB::raw('COALESCE(price,0) as price'))
            ->get()
            ->groupBy('category_id');

        $payload = $cats->map(function ($c) use ($services) {
            $items = collect($services->get($c->id, []))->map(function ($s) {
                return ['id' => $s->id, 'name' => $s->name, 'price' => (float)$s->price];
            });
            return [
                'id' => $c->id,
                'name' => $c->name,
                'active' => (bool)$c->is_active,
                'count' => (int)$c->count,
                'items' => $items,
            ];
        });

        return Inertia::render('Settings/Procedimentos', [
            'categories' => $payload,
        ]);
    }
}