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

    public function test_update_with_merge_handles_non_array_colors(): void
    {
        $business = Business::factory()->create([
            'colors' => 'invalid',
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

    public function test_update_with_merge_handles_non_array_images(): void
    {
        $business = Business::factory()->create([
            'images' => 'invalid',
        ]);

        $data = [
            'images' => [
                'logo' => 'logo.png',
            ],
        ];

        $this->repository->shouldReceive('update')
            ->once()
            ->with($business->business_id, Mockery::on(function ($arg) {
                return isset($arg['images']['logo']) &&
                    $arg['images']['logo'] === 'logo.png';
            }))
            ->andReturn(true);

        $result = $this->service->updateWithMerge($business, $data);

        $this->assertInstanceOf(Business::class, $result);
    }

    public function test_update_with_merge_skips_colors_when_not_in_data(): void
    {
        $business = Business::factory()->create([
            'colors' => ['primary' => '#FF0000'],
        ]);

        $data = ['name' => 'Updated Name'];

        $this->repository->shouldReceive('update')
            ->once()
            ->with($business->business_id, $data)
            ->andReturn(true);

        $result = $this->service->updateWithMerge($business, $data);

        $this->assertInstanceOf(Business::class, $result);
        $business->refresh();
        $this->assertEquals(['primary' => '#FF0000'], $business->colors);
    }

    public function test_update_with_merge_skips_images_when_not_in_data(): void
    {
        $business = Business::factory()->create([
            'images' => ['logo' => 'logo.png'],
        ]);

        $data = ['name' => 'Updated Name'];

        $this->repository->shouldReceive('update')
            ->once()
            ->with($business->business_id, $data)
            ->andReturn(true);

        $result = $this->service->updateWithMerge($business, $data);

        $this->assertInstanceOf(Business::class, $result);
        $business->refresh();
        $this->assertEquals(['logo' => 'logo.png'], $business->images);
    }

    public function test_merge_associative_arrays_handles_non_array_base_value(): void
    {
        $base = [
            'key' => 'string_value',
        ];
        $incoming = [
            'key' => ['nested' => 'value'],
        ];

        $result = $this->service->mergeAssociativeArrays($base, $incoming);

        $this->assertEquals(['nested' => 'value'], $result['key']);
    }

    public function test_merge_associative_arrays_handles_missing_base_key(): void
    {
        $base = [
            'existing' => 'value',
        ];
        $incoming = [
            'new_key' => [
                'nested' => 'value',
            ],
        ];

        $result = $this->service->mergeAssociativeArrays($base, $incoming);

        $this->assertEquals(['nested' => 'value'], $result['new_key']);
    }

    public function test_merge_associative_arrays_handles_deeply_nested_arrays(): void
    {
        $base = [
            'level1' => [
                'level2' => [
                    'level3' => [
                        'value' => 'original',
                        'other' => 'preserved',
                    ],
                ],
            ],
        ];
        $incoming = [
            'level1' => [
                'level2' => [
                    'level3' => [
                        'value' => 'updated',
                        'new' => 'added',
                    ],
                ],
            ],
        ];

        $result = $this->service->mergeAssociativeArrays($base, $incoming);

        $this->assertEquals('updated', $result['level1']['level2']['level3']['value']);
        $this->assertEquals('preserved', $result['level1']['level2']['level3']['other']);
        $this->assertEquals('added', $result['level1']['level2']['level3']['new']);
    }

    public function test_merge_associative_arrays_handles_mixed_types(): void
    {
        $base = [
            'string' => 'value',
            'number' => 123,
            'boolean' => true,
            'null' => null,
            'array' => ['a', 'b'],
        ];
        $incoming = [
            'string' => 'updated',
            'number' => 456,
            'boolean' => false,
            'null' => 'not null',
            'array' => ['c', 'd'],
        ];

        $result = $this->service->mergeAssociativeArrays($base, $incoming);

        $this->assertEquals('updated', $result['string']);
        $this->assertEquals(456, $result['number']);
        $this->assertEquals(false, $result['boolean']);
        $this->assertEquals('not null', $result['null']);
        $this->assertEquals(['c', 'd'], $result['array']);
    }

    public function test_merge_associative_arrays_handles_large_arrays(): void
    {
        $base = [];
        $incoming = [];

        for ($i = 0; $i < 100; $i++) {
            $base["key_$i"] = "value_$i";
            $incoming["key_$i"] = "updated_$i";
        }

        $result = $this->service->mergeAssociativeArrays($base, $incoming);

        $this->assertCount(100, $result);
        $this->assertEquals('updated_0', $result['key_0']);
        $this->assertEquals('updated_99', $result['key_99']);
    }

    public function test_merge_associative_arrays_handles_complex_colors_structure(): void
    {
        $base = [
            'primary' => '#000000',
            'secondary' => '#FFFFFF',
            'accent' => [
                'main' => '#FF0000',
                'hover' => '#CC0000',
            ],
            'text' => [
                'primary' => '#000000',
                'secondary' => '#666666',
            ],
        ];
        $incoming = [
            'primary' => '#111111',
            'accent' => [
                'main' => '#00FF00',
                'active' => '#00CC00',
            ],
            'text' => [
                'primary' => '#333333',
            ],
            'background' => '#F5F5F5',
        ];

        $result = $this->service->mergeAssociativeArrays($base, $incoming);

        $this->assertEquals('#111111', $result['primary']);
        $this->assertEquals('#FFFFFF', $result['secondary']);
        $this->assertEquals('#00FF00', $result['accent']['main']);
        $this->assertEquals('#CC0000', $result['accent']['hover']);
        $this->assertEquals('#00CC00', $result['accent']['active']);
        $this->assertEquals('#333333', $result['text']['primary']);
        $this->assertEquals('#666666', $result['text']['secondary']);
        $this->assertEquals('#F5F5F5', $result['background']);
    }

    public function test_update_with_merge_handles_both_colors_and_images(): void
    {
        $business = Business::factory()->create([
            'colors' => ['primary' => '#000000'],
            'images' => ['logo' => 'logo1.png'],
        ]);

        $data = [
            'colors' => [
                'primary' => '#111111',
                'secondary' => '#222222',
            ],
            'images' => [
                'logo' => 'logo2.png',
                'banner' => 'banner.png',
            ],
        ];

        $this->repository->shouldReceive('update')
            ->once()
            ->with($business->business_id, Mockery::on(function ($arg) {
                return isset($arg['colors']['primary']) &&
                    $arg['colors']['primary'] === '#111111' &&
                    isset($arg['colors']['secondary']) &&
                    isset($arg['images']['logo']) &&
                    $arg['images']['logo'] === 'logo2.png' &&
                    isset($arg['images']['banner']);
            }))
            ->andReturn(true);

        $result = $this->service->updateWithMerge($business, $data);

        $this->assertInstanceOf(Business::class, $result);
    }

    public function test_update_with_merge_handles_empty_colors_update(): void
    {
        $business = Business::factory()->create([
            'colors' => ['primary' => '#000000', 'secondary' => '#FFFFFF'],
        ]);

        $data = [
            'colors' => [],
        ];

        $this->repository->shouldReceive('update')
            ->once()
            ->with($business->business_id, Mockery::on(function ($arg) {
                return isset($arg['colors']) && is_array($arg['colors']);
            }))
            ->andReturn(true);

        $result = $this->service->updateWithMerge($business, $data);

        $this->assertInstanceOf(Business::class, $result);
    }

    public function test_update_with_merge_handles_empty_images_update(): void
    {
        $business = Business::factory()->create([
            'images' => ['logo' => 'logo.png', 'banner' => 'banner.png'],
        ]);

        $data = [
            'images' => [],
        ];

        $this->repository->shouldReceive('update')
            ->once()
            ->with($business->business_id, Mockery::on(function ($arg) {
                return isset($arg['images']) && is_array($arg['images']);
            }))
            ->andReturn(true);

        $result = $this->service->updateWithMerge($business, $data);

        $this->assertInstanceOf(Business::class, $result);
    }

    public function test_merge_associative_arrays_preserves_order_when_possible(): void
    {
        $base = [
            'a' => 1,
            'b' => 2,
            'c' => 3,
        ];
        $incoming = [
            'd' => 4,
            'a' => 10,
            'e' => 5,
        ];

        $result = $this->service->mergeAssociativeArrays($base, $incoming);

        $this->assertEquals(10, $result['a']);
        $this->assertEquals(2, $result['b']);
        $this->assertEquals(3, $result['c']);
        $this->assertEquals(4, $result['d']);
        $this->assertEquals(5, $result['e']);
    }

    public function test_update_with_merge_handles_concurrent_updates_simulation(): void
    {
        $business = Business::factory()->create([
            'colors' => ['primary' => '#000000'],
            'images' => ['logo' => 'logo1.png'],
        ]);

        // Simular duas atualizações "concorrentes"
        $data1 = ['colors' => ['primary' => '#111111', 'secondary' => '#222222']];
        $data2 = ['images' => ['logo' => 'logo2.png', 'banner' => 'banner.png']];

        $this->repository->shouldReceive('update')
            ->twice()
            ->andReturn(true);

        $result1 = $this->service->updateWithMerge($business, $data1);
        $result2 = $this->service->updateWithMerge($business->fresh(), $data2);

        $this->assertInstanceOf(Business::class, $result1);
        $this->assertInstanceOf(Business::class, $result2);
    }

    public function test_merge_associative_arrays_handles_very_deep_nesting(): void
    {
        $base = [
            'level1' => [
                'level2' => [
                    'level3' => [
                        'level4' => [
                            'level5' => ['value' => 'deep'],
                        ],
                    ],
                ],
            ],
        ];
        $incoming = [
            'level1' => [
                'level2' => [
                    'level3' => [
                        'level4' => [
                            'level5' => ['value' => 'updated', 'new' => 'added'],
                        ],
                    ],
                ],
            ],
        ];

        $result = $this->service->mergeAssociativeArrays($base, $incoming);

        $this->assertEquals('updated', $result['level1']['level2']['level3']['level4']['level5']['value']);
        $this->assertEquals('added', $result['level1']['level2']['level3']['level4']['level5']['new']);
    }

    public function test_update_with_merge_validates_repository_call_parameters(): void
    {
        $business = Business::factory()->create([
            'colors' => ['primary' => '#000000'],
        ]);

        $data = [
            'colors' => ['primary' => '#111111'],
            'name' => 'Updated Name',
        ];

        $this->repository->shouldReceive('update')
            ->once()
            ->with(
                $business->business_id,
                Mockery::on(function ($arg) {
                    return isset($arg['colors']['primary']) &&
                        $arg['colors']['primary'] === '#111111' &&
                        isset($arg['name']) &&
                        $arg['name'] === 'Updated Name' &&
                        ! isset($arg['hours']); // Garantir que 'hours' não está presente
                })
            )
            ->andReturn(true);

        $result = $this->service->updateWithMerge($business, $data);

        $this->assertInstanceOf(Business::class, $result);
    }

    public function test_merge_associative_arrays_handles_unicode_keys(): void
    {
        $base = [
            'normal_key' => 'value1',
        ];
        $incoming = [
            'normal_key' => 'value2',
            'chave_com_acento' => 'valor',
            'ключ' => 'значение',
            '🔑' => 'emoji',
        ];

        $result = $this->service->mergeAssociativeArrays($base, $incoming);

        $this->assertEquals('value2', $result['normal_key']);
        $this->assertEquals('valor', $result['chave_com_acento']);
        $this->assertEquals('значение', $result['ключ']);
        $this->assertEquals('emoji', $result['🔑']);
    }

    public function test_update_with_merge_handles_very_large_arrays(): void
    {
        $business = Business::factory()->create([
            'colors' => [],
        ]);

        $largeColors = [];
        for ($i = 0; $i < 1000; $i++) {
            $largeColors["color_$i"] = '#'.str_pad(dechex($i), 6, '0', STR_PAD_LEFT);
        }

        $data = ['colors' => $largeColors];

        $this->repository->shouldReceive('update')
            ->once()
            ->with($business->business_id, Mockery::type('array'))
            ->andReturn(true);

        $result = $this->service->updateWithMerge($business, $data);

        $this->assertInstanceOf(Business::class, $result);
    }

    public function test_merge_associative_arrays_handles_circular_reference_prevention(): void
    {
        // Testar que não há referências circulares (mesmo que PHP não permita diretamente)
        $base = [
            'a' => ['value' => 1],
        ];
        $incoming = [
            'a' => ['value' => 2, 'nested' => ['deep' => 'value']],
        ];

        $result = $this->service->mergeAssociativeArrays($base, $incoming);

        $this->assertEquals(2, $result['a']['value']);
        $this->assertEquals('value', $result['a']['nested']['deep']);
        $this->assertIsArray($result['a']);
        $this->assertIsArray($result['a']['nested']);
    }

    public function test_update_with_merge_handles_empty_data_array(): void
    {
        $business = Business::factory()->create([
            'colors' => ['primary' => '#000000'],
            'images' => ['logo' => 'logo.png'],
        ]);

        $data = [];

        $this->repository->shouldReceive('update')
            ->once()
            ->with($business->business_id, [])
            ->andReturn(true);

        $result = $this->service->updateWithMerge($business, $data);

        $this->assertInstanceOf(Business::class, $result);
        $business->refresh();
        $this->assertEquals(['primary' => '#000000'], $business->colors);
    }

    public function test_merge_associative_arrays_handles_numeric_string_keys(): void
    {
        $base = [
            '0' => 'zero',
            '1' => 'one',
            '2' => 'two',
        ];
        $incoming = [
            '1' => 'ONE',
            '3' => 'three',
        ];

        $result = $this->service->mergeAssociativeArrays($base, $incoming);

        $this->assertEquals('zero', $result['0']);
        $this->assertEquals('ONE', $result['1']);
        $this->assertEquals('two', $result['2']);
        $this->assertEquals('three', $result['3']);
    }

    public function test_update_with_merge_handles_partial_color_update(): void
    {
        $business = Business::factory()->create([
            'colors' => [
                'primary' => '#000000',
                'secondary' => '#FFFFFF',
                'accent' => '#FF0000',
            ],
        ]);

        $data = [
            'colors' => [
                'accent' => '#00FF00',
            ],
        ];

        $this->repository->shouldReceive('update')
            ->once()
            ->with($business->business_id, Mockery::on(function ($arg) {
                return isset($arg['colors']['primary']) &&
                    $arg['colors']['primary'] === '#000000' &&
                    isset($arg['colors']['secondary']) &&
                    $arg['colors']['secondary'] === '#FFFFFF' &&
                    isset($arg['colors']['accent']) &&
                    $arg['colors']['accent'] === '#00FF00';
            }))
            ->andReturn(true);

        $result = $this->service->updateWithMerge($business, $data);

        $this->assertInstanceOf(Business::class, $result);
    }
}
