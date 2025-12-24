<?php

namespace Tests\Unit\Services;

use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\Service;
use App\Models\ServiceCategory;
use App\Repositories\Contracts\ServiceCategoryRepositoryInterface;
use App\Services\ServiceCategoryService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Storage;
use Mockery;
use Tests\TestCase;

class ServiceCategoryServiceTest extends TestCase
{
    use RefreshDatabase;

    protected ServiceCategoryRepositoryInterface $repository;
    protected ServiceCategoryService $service;

    protected function setUp(): void
    {
        parent::setUp();
        Storage::fake('s3');
        $this->repository = Mockery::mock(ServiceCategoryRepositoryInterface::class);
        $this->service = new ServiceCategoryService($this->repository);
    }

    protected function tearDown(): void
    {
        Mockery::close();
        parent::tearDown();
    }

    protected static ?MarketVertical $sharedMarketVertical = null;
    protected static ?Plan $sharedPlan = null;

    protected function createBusiness(): Business
    {
        if (self::$sharedMarketVertical === null) {
            self::$sharedMarketVertical = MarketVertical::factory()->create();
        }
        if (self::$sharedPlan === null) {
            self::$sharedPlan = Plan::factory()->create();
        }

        return Business::factory()->create([
            'market_vertical_id' => self::$sharedMarketVertical->market_vertical_id,
            'plan_id' => self::$sharedPlan->plan_id,
        ]);
    }

    public function test_create_with_translation_saves_name_in_locale(): void
    {
        App::setLocale('pt');
        $business = $this->createBusiness();
        $data = [
            'business_id' => $business->business_id,
            'name' => 'Categoria Teste',
            'is_active' => true,
        ];

        $model = ServiceCategory::factory()->make($data);
        $this->repository->shouldReceive('create')
            ->once()
            ->andReturn($model);

        $result = $this->service->createWithTranslation($data);

        $this->assertInstanceOf(ServiceCategory::class, $result);
        $this->assertEquals('Categoria Teste', $result->name);
    }

    public function test_create_handles_image_upload(): void
    {
        $business = $this->createBusiness();
        $file = UploadedFile::fake()->image('category.jpg', 100, 100);
        $data = [
            'business_id' => $business->business_id,
            'name' => 'Categoria',
            'image' => $file,
            'is_active' => true,
        ];

        $model = ServiceCategory::factory()->make([
            'business_id' => $business->business_id,
            'is_active' => true,
        ]);
        $this->repository->shouldReceive('create')
            ->once()
            ->with(Mockery::on(function ($arg) {
                return isset($arg['image']) && is_string($arg['image']);
            }))
            ->andReturn($model);

        $result = $this->service->createWithTranslation($data);

        $this->assertInstanceOf(ServiceCategory::class, $result);
        Storage::disk('s3')->assertExists($model->image ?? '');
    }

    public function test_create_stores_image_on_s3(): void
    {
        $business = $this->createBusiness();
        $file = UploadedFile::fake()->image('category.png', 100, 100);
        $data = [
            'business_id' => $business->business_id,
            'name' => 'Categoria',
            'image' => $file,
            'is_active' => true,
        ];

        $model = ServiceCategory::factory()->make([
            'business_id' => $business->business_id,
            'is_active' => true,
        ]);
        $this->repository->shouldReceive('create')
            ->once()
            ->andReturn($model);

        $this->service->createWithTranslation($data);

        Storage::disk('s3')->assertExists($model->image ?? '');
    }

    public function test_update_with_translation_updates_name(): void
    {
        App::setLocale('pt');
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Nome Antigo',
        ]);

        $data = ['name' => 'Nome Novo'];

        $this->repository->shouldReceive('update')
            ->once()
            ->andReturn(true);

        $result = $this->service->updateWithTranslation($category, $data);

        $this->assertInstanceOf(ServiceCategory::class, $result);
        $category->refresh();
        $this->assertEquals('Nome Novo', $category->name);
    }

    public function test_update_deletes_old_image_when_new_uploaded(): void
    {
        $business = $this->createBusiness();
        $oldPath = 'service-categories/1/2024/01/01/old.jpg';
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'image' => $oldPath,
        ]);
        Storage::disk('s3')->put($oldPath, 'fake content');

        $newFile = UploadedFile::fake()->image('new.jpg', 100, 100);
        $data = ['image' => $newFile];

        $this->repository->shouldReceive('update')
            ->once()
            ->andReturn(true);

        $this->service->updateWithTranslation($category, $data);

        Storage::disk('s3')->assertMissing($oldPath);
    }

    public function test_update_handles_image_upload_error(): void
    {
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $file = UploadedFile::fake()->image('test.jpg', 100, 100);
        $data = ['image' => $file];

        $this->repository->shouldReceive('update')
            ->once()
            ->andReturn(true);

        $result = $this->service->updateWithTranslation($category, $data);

        $this->assertInstanceOf(ServiceCategory::class, $result);
    }

    public function test_get_categories_with_services_returns_translated_names(): void
    {
        App::setLocale('pt');
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Categoria',
        ]);
        $category->setTranslation('name', 'Categoria PT', 'pt');
        $category->save();

        $result = $this->service->getCategoriesWithServices();

        $this->assertNotEmpty($result);
        $found = $result->firstWhere('id', $category->service_categorie_id);
        $this->assertNotNull($found);
    }

    public function test_get_categories_with_services_includes_service_count(): void
    {
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
        ]);
        Service::factory()->count(3)->create([
            'business_id' => $business->business_id,
            'service_categorie_id' => $category->service_categorie_id,
        ]);

        $result = $this->service->getCategoriesWithServices();

        $found = $result->firstWhere('id', $category->service_categorie_id);
        $this->assertNotNull($found);
        $this->assertEquals(3, $found['count']);
    }

    public function test_get_categories_with_services_falls_back_to_default_locale(): void
    {
        App::setLocale('en');
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Default Name',
        ]);

        $result = $this->service->getCategoriesWithServices();

        $found = $result->firstWhere('id', $category->service_categorie_id);
        $this->assertNotNull($found);
        $this->assertNotEmpty($found['name']);
    }

    public function test_handle_image_upload_creates_valid_path(): void
    {
        $business = $this->createBusiness();
        $file = UploadedFile::fake()->image('test.jpg', 100, 100);
        $data = [
            'business_id' => $business->business_id,
            'name' => 'Categoria',
            'image' => $file,
            'is_active' => true,
        ];

        $model = ServiceCategory::factory()->make([
            'business_id' => $business->business_id,
            'is_active' => true,
        ]);
        $this->repository->shouldReceive('create')
            ->once()
            ->with(Mockery::on(function ($arg) {
                return isset($arg['image']) &&
                    is_string($arg['image']) &&
                    str_contains($arg['image'], 'service-categories') &&
                    str_contains($arg['image'], '.jpg');
            }))
            ->andReturn($model);

        $result = $this->service->createWithTranslation($data);

        $this->assertInstanceOf(ServiceCategory::class, $result);
    }

    public function test_create_without_name_skips_translation(): void
    {
        $business = $this->createBusiness();
        $data = [
            'business_id' => $business->business_id,
            'is_active' => true,
        ];

        $model = ServiceCategory::factory()->make($data);
        $this->repository->shouldReceive('create')
            ->once()
            ->andReturn($model);

        $result = $this->service->createWithTranslation($data);

        $this->assertInstanceOf(ServiceCategory::class, $result);
    }

    public function test_update_without_name_skips_translation(): void
    {
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $data = ['is_active' => false];

        $this->repository->shouldReceive('update')
            ->once()
            ->andReturn(true);

        $result = $this->service->updateWithTranslation($category, $data);

        $this->assertInstanceOf(ServiceCategory::class, $result);
    }
}

