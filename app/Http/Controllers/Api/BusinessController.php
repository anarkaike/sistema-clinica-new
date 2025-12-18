<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\BusinessRequest;
use App\Models\Business;
use App\Http\Resources\BusinessResource;
use Illuminate\Support\Arr;
use Orion\Http\Requests\Request;

class BusinessController extends ResourceController
{
    protected $model = Business::class;

    protected $request = BusinessRequest::class;

    public function update(Request $request, ...$args)
    {
        $id = $args[0] ?? $request->route('business');
        $model = $this->resolveModel()->newQuery()->findOrFail($id);
        $data = $request->validated();

        if ($request->has('colors')) {
            $existing = is_array($model->colors) ? $model->colors : [];
            $incoming = (array) ($request->input('colors') ?? []);
            $data['colors'] = $this->mergeAssoc($existing, $incoming);
        }

        if ($request->has('images')) {
            $existing = is_array($model->images) ? $model->images : [];
            $incoming = (array) ($request->input('images') ?? []);
            $data['images'] = $this->mergeAssoc($existing, $incoming);
        }

        $model->fill($data);
        $model->save();

        return $this->successResponse(
            BusinessResource::make($model),
            __('api.updated')
        );
    }

    protected function mergeAssoc(array $base, array $incoming): array
    {
        foreach ($incoming as $k => $v) {
            if (is_array($v) && isset($base[$k]) && is_array($base[$k])) {
                // Se for array associativo, faz merge recursivo.
                // Se for sequencial (lista), substitui o valor antigo pelo novo.
                if (Arr::isAssoc($v)) {
                    $base[$k] = $this->mergeAssoc($base[$k], $v);
                } else {
                    $base[$k] = $v;
                }
            } else {
                $base[$k] = $v;
            }
        }

        return $base;
    }
}
