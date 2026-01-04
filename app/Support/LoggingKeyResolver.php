<?php

namespace App\Support;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Orion\Drivers\Standard\KeyResolver as BaseKeyResolver;

class LoggingKeyResolver extends BaseKeyResolver
{
    public function resolveStandardOperationKey(Request $request, array $args)
    {
        $key = parent::resolveStandardOperationKey($request, $args);
        $this->log('resolveStandardOperationKey', $request, $args, $key);

        return $key;
    }

    public function resolveRelationOperationParentKey(Request $request, array $args)
    {
        $key = parent::resolveRelationOperationParentKey($request, $args);
        $this->log('resolveRelationOperationParentKey', $request, $args, $key);

        return $key;
    }

    public function resolveRelationOperationRelatedKey(Request $request, array $args)
    {
        $key = parent::resolveRelationOperationRelatedKey($request, $args);
        $this->log('resolveRelationOperationRelatedKey', $request, $args, $key);

        return $key;
    }

    protected function log(string $method, Request $request, array $args, $key): void
    {
        Log::info('LoggingKeyResolver::'.$method, [
            'request_path' => $request->path(),
            'request_method' => $request->method(),
            'x_business_id_header' => $request->header('X-Business-Id'),
            'x_business_slug_header' => $request->header('X-Business-Slug'),
            'tenant_context_business_id' => \App\Services\TenantContext::fromRequest($request)->businessId(),
            'route' => $request->route()?->getName(),
            'args' => $args,
            'resolved_key' => $key,
        ]);
    }
}
