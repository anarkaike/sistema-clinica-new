<?php

namespace App\Facades;

use Illuminate\Support\Facades\Facade;

/**
 * @method static string|null suggest(string $error, array $context)
 * @method static bool isEnabled()
 *
 * @see \App\Services\Ai\AiService
 */
class AiService extends Facade
{
    /**
     * Get the registered name of the component.
     *
     * @return string
     */
    protected static function getFacadeAccessor()
    {
        return \App\Services\Ai\Contracts\AiServiceInterface::class;
    }
}
