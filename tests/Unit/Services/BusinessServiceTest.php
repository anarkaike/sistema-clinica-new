<?php

namespace Tests\Unit\Services;

use App\Models\Business;
use App\Repositories\Contracts\BusinessRepositoryInterface;
use App\Services\BusinessService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Mockery;
use Tests\TestCase;

class BusinessServiceTest extends TestCase
{
    use RefreshDatabase;

    protected BusinessRepositoryInterface $repository;

    protected BusinessService $service;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = Mockery::mock(BusinessRepositoryInterface::class);
        $this->service = new BusinessService($this->repository);
    }

    protected function tearDown(): void
    {
        Mockery::close();
        parent::tearDown();
    }

    public function test_merge_associative_arrays_merges_nested_arrays(): void
    {
        $base = [
            'primary' => '#FF0000',
            'secondary' => '#00FF00',
            'custom' => [
                'accent' => '#0000FF',
            ],
        ];
        $incoming = [
            'primary' => '#FF0001',
            'custom' => [
                'accent' => '#0000FF',
                'highlight' => '#FFFF00',
            ],
        ];

        $result = $this->service->mergeAssociativeArrays($base, $incoming);

        $this->assertEquals('#FF0001', $result['primary']);
        $this->assertEquals('#00FF00', $result['secondary']);
        $this->assertEquals('#0000FF', $result['custom']['accent']);
        $this->assertEquals('#FFFF00', $result['custom']['highlight']);
    }

    public function test_merge_associative_arrays_replaces_sequential_arrays(): void
    {
        $base = [
            'items' => ['a', 'b', 'c'],
        ];
        $incoming = [
            'items' => ['x', 'y'],
        ];

        $result = $this->service->mergeAssociativeArrays($base, $incoming);

        $this->assertEquals(['x', 'y'], $result['items']);
    }

    public function test_merge_associative_arrays_handles_new_keys(): void
    {
        $base = [
            'existing' => 'value',
        ];
        $incoming = [
            'new_key' => 'new_value',
        ];

        $result = $this->service->mergeAssociativeArrays($base, $incoming);

        $this->assertEquals('value', $result['existing']);
        $this->assertEquals('new_value', $result['new_key']);
    }

    public function test_merge_associative_arrays_handles_empty_arrays(): void
    {
        $base = [];
        $incoming = [
            'key' => 'value',
        ];

        $result = $this->service->mergeAssociativeArrays($base, $incoming);

        $this->assertEquals('value', $result['key']);
    }

    public function test_merge_associative_arrays_handles_null_values(): void
    {
        $base = [
            'key' => 'value',
        ];
        $incoming = [
            'key' => null,
        ];

        $result = $this->service->mergeAssociativeArrays($base, $incoming);

        $this->assertNull($result['key']);
    }

    public function test_update_with_merge_merges_colors(): void
    {
        $business = Business::factory()->create([
            'colors' => [
                'primary' => '#FF0000',
                'secondary' => '#00FF00',
            ],
        ]);

        $data = [
            'colors' => [
                'primary' => '#FF0001',
                'accent' => '#0000FF',
            ],
        ];

        $this->repository->shouldReceive('update')
            ->once()
            ->with($business->business_id, Mockery::on(function ($arg) {
                return isset($arg['colors']['primary']) &&
                    $arg['colors']['primary'] === '#FF0001' &&
                    isset($arg['colors']['secondary']) &&
                    $arg['colors']['secondary'] === '#00FF00' &&
                    isset($arg['colors']['accent']) &&
                    $arg['colors']['accent'] === '#0000FF';
            }))
            ->andReturn(true);

        $result = $this->service->updateWithMerge($business, $data);

        $this->assertInstanceOf(Business::class, $result);
    }

    public function test_update_with_merge_merges_images(): void
    {
        $business = Business::factory()->create([
            'images' => [
                'logo' => 'old-logo.png',
            ],
        ]);

        $data = [
            'images' => [
                'logo' => 'new-logo.png',
                'banner' => 'banner.png',
            ],
        ];

        $this->repository->shouldReceive('update')
            ->once()
            ->with($business->business_id, Mockery::on(function ($arg) {
                return isset($arg['images']['logo']) &&
                    $arg['images']['logo'] === 'new-logo.png' &&
                    isset($arg['images']['banner']) &&
                    $arg['images']['banner'] === 'banner.png';
            }))
            ->andReturn(true);

        $result = $this->service->updateWithMerge($business, $data);

        $this->assertInstanceOf(Business::class, $result);
    }

    public function test_update_with_merge_handles_null_colors(): void
    {
        $business = Business::factory()->create([
            'colors' => null,
        ]);

        $data = [
            'colors' => [
                'primary' => '#FF0000',
            ],
        ];

        $this->repository->shouldReceive('update')
            ->once()
            ->with($business->business_id, Mockery::on(function ($arg) {
                return isset($arg['colors']['primary']) &&
                    $arg['colors']['primary'] === '#FF0000';
            }))
            ->andReturn(true);

        $result = $this->service->updateWithMerge($business, $data);

        $this->assertInstanceOf(Business::class, $result);
    }

    public function test_update_with_merge_updates_business_via_repository(): void
    {
        $business = Business::factory()->create();
        $data = ['name' => 'Updated Name'];

        $this->repository->shouldReceive('update')
            ->once()
            ->with($business->business_id, $data)
            ->andReturn(true);

        $result = $this->service->updateWithMerge($business, $data);

        $this->assertInstanceOf(Business::class, $result);
    }
}
