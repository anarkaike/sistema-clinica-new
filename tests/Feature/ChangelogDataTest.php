<?php

namespace Tests\Feature;

use App\Repositories\Contracts\UserChangelogViewRepositoryInterface;
use App\Services\ChangelogService;
use Illuminate\Support\Facades\File;
use Mockery;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class ChangelogDataTest extends TestCase
{
    public function test_loads_product_changelog_without_an_agent_workspace(): void
    {
        $data = $this->service()->loadChangelogData();

        $this->assertIsString($data['current_version']);
        $this->assertIsArray($data['versions']);
    }

    public function test_reports_a_missing_changelog(): void
    {
        File::shouldReceive('exists')->once()->with(resource_path('changelog.json'))->andReturn(false);

        $this->expectException(\RuntimeException::class);
        $this->expectExceptionMessage('file_not_found');

        $this->service()->loadChangelogData();
    }

    #[DataProvider('invalidChangelogs')]
    public function test_rejects_invalid_or_scalar_json(string $content): void
    {
        File::shouldReceive('exists')->once()->with(resource_path('changelog.json'))->andReturn(true);
        File::shouldReceive('get')->once()->with(resource_path('changelog.json'))->andReturn($content);

        $this->expectException(\RuntimeException::class);
        $this->expectExceptionMessage('invalid_json');

        $this->service()->loadChangelogData();
    }

    public static function invalidChangelogs(): array
    {
        return [
            'malformed' => ['{'],
            'null' => ['null'],
            'string' => ['"release"'],
        ];
    }

    public function test_debug_log_route_is_not_exposed(): void
    {
        $this->get('/test-log')->assertNotFound();
    }

    private function service(): ChangelogService
    {
        return new ChangelogService(Mockery::mock(UserChangelogViewRepositoryInterface::class));
    }
}
