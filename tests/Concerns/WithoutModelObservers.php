<?php

namespace Tests\Concerns;

use Illuminate\Database\Eloquent\Model;

/**
 * Trait para desabilitar observers durante testes
 *
 * Observers podem fazer queries extras e disparar eventos que tornam
 * testes mais lentos. Use este trait quando não precisar testar
 * side-effects de observers.
 *
 * Uso:
 * ```php
 * use Tests\Concerns\WithoutModelObservers;
 *
 * class MyTest extends TestCase {
 *     use WithoutModelObservers;
 * }
 * ```
 */
trait WithoutModelObservers
{
    /**
     * Setup para desabilitar observers
     */
    protected function setUpWithoutModelObservers(): void
    {
        // Desabilitar event dispatcher de todos os models
        // Isso previne que observers sejam disparados
        Model::unsetEventDispatcher();
    }

    /**
     * Teardown para restaurar observers
     */
    protected function tearDownWithoutModelObservers(): void
    {
        // Restaurar event dispatcher
        // Importante para não afetar outros testes
        Model::setEventDispatcher(app('events'));
    }

    /**
     * Hook do PHPUnit - chamado antes de cada teste
     */
    protected function setUp(): void
    {
        parent::setUp();
        $this->setUpWithoutModelObservers();
    }

    /**
     * Hook do PHPUnit - chamado após cada teste
     */
    protected function tearDown(): void
    {
        $this->tearDownWithoutModelObservers();
        parent::tearDown();
    }
}
