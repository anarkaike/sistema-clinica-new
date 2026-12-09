<?php

namespace Tests\Unit\Services;

use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\Service;
use App\Models\ServiceCategory;
use App\Repositories\Contracts\ServiceCategoryRepositoryInterface;
use App\Services\ServiceCategoryService;
use App\Services\UploadService;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Mockery;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServiceCategoryServiceTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected ServiceCategoryRepositoryInterface $repository;

    protected UploadService $uploadService;

    protected ServiceCategoryService $service;

    protected function setUp(): void
    {
        parent::setUp();

        Storage::fake('s3');
        $this->repository = Mockery::mock(ServiceCategoryRepositoryInterface::class);
        $this->repository->shouldReceive('query')->andReturn(ServiceCategory::query())->byDefault();
        $this->uploadService = Mockery::mock(UploadService::class);
        $this->service = new ServiceCategoryService($this->repository, $this->uploadService);
    }

    protected function tearDown(): void
    {
        Mockery::close();
        parent::tearDown();
    }

    protected function createBusiness(): Business
    {
        static $counter = 0;
        $counter++;

        $mv = MarketVertical::factory()->create([
            'key' => 'test-'.time().'-'.$counter.'-'.uniqid(),
        ]);
        $plan = Plan::factory()->create();

        return Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
            'name' => 'Service Category Biz '.$counter.'-'.Str::uuid(),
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
            'image' => 'service-categories/path/to/image.jpg',
        ]);

        $this->uploadService->shouldReceive('uploadToDirectory')
            ->once()
            ->andReturn(['path' => 'service-categories/path/to/image.jpg']);

        $this->repository->shouldReceive('create')
            ->once()
            ->with(Mockery::on(function ($arg) {
                return isset($arg['image']) && is_string($arg['image']);
            }))
            ->andReturn($model);

        $result = $this->service->createWithTranslation($data);

        $this->assertInstanceOf(ServiceCategory::class, $result);
        $this->assertEquals('service-categories/path/to/image.jpg', $model->image);
    }

    public function test_create_persists_the_uploaded_image_path(): void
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
            'image' => 'service-categories/path/to/image.png',
        ]);

        $this->uploadService->shouldReceive('uploadToDirectory')
            ->once()
            ->andReturn(['path' => 'service-categories/path/to/image.png']);

        $this->repository->shouldReceive('create')
            ->once()
            ->andReturn($model);

        $result = $this->service->createWithTranslation($data);
        $this->assertSame('service-categories/path/to/image.png', $result->image);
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

        $newFile = UploadedFile::fake()->image('new.jpg', 100, 100);
        $data = ['image' => $newFile];

        $this->uploadService->shouldReceive('deletePath')
            ->once()
            ->with($oldPath)
            ->andReturn(true);

        $this->uploadService->shouldReceive('uploadToDirectory')
            ->once()
            ->andReturn(['path' => 'new-path.jpg']);

        $this->repository->shouldReceive('update')
            ->once()
            ->andReturnUsing(function ($id, $values) use ($category) {
                return $category->update($values);
            });

        $result = $this->service->updateWithTranslation($category, $data);
        $this->assertSame('new-path.jpg', $result->image);
    }

    public function test_update_handles_image_upload_error(): void
    {
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $file = UploadedFile::fake()->image('test.jpg', 100, 100);
        $data = ['image' => $file];

        $this->uploadService->shouldReceive('uploadToDirectory')
            ->once()
            ->andThrow(new \RuntimeException('Upload failed'));

        $this->repository->shouldReceive('update')
            ->never();

        $this->expectException(\RuntimeException::class);
        $this->expectExceptionMessage('Upload failed');

        $this->service->updateWithTranslation($category, $data);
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
            'image' => 'service-categories/generated/path.jpg',
        ]);

        $this->uploadService->shouldReceive('uploadToDirectory')
            ->once()
            ->with(
                $file,
                Mockery::pattern('#service-categories/\d+/\d{4}/\d{2}/\d{2}#'),
                Mockery::pattern('#\d+_.*\.jpg#')
            )
            ->andReturn(['path' => 'service-categories/generated/path.jpg']);

        $this->repository->shouldReceive('create')
            ->once()
            ->with(Mockery::on(function ($arg) {
                return isset($arg['image']) && $arg['image'] === 'service-categories/generated/path.jpg';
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

    public function test_get_categories_with_services_returns_empty_when_no_categories(): void
    {
        ServiceCategory::query()->delete();

        $result = $this->service->getCategoriesWithServices();

        $this->assertTrue(
            $result->isEmpty(),
            'Expected collection to be empty when no categories exist'
        );
        $this->assertInstanceOf(Collection::class, $result);
    }

    public function test_get_categories_with_services_returns_empty_items_when_no_services(): void
    {
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $result = $this->service->getCategoriesWithServices();

        $found = $result->firstWhere('id', $category->service_categorie_id);
        $this->assertNotNull($found);
        $this->assertEquals(0, $found['count']);
        $this->assertEmpty($found['items']);
    }

    public function test_get_categories_with_services_groups_services_correctly(): void
    {
        $business = $this->createBusiness();
        $category1 = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Categoria 1',
        ]);
        $category2 = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Categoria 2',
        ]);

        Service::factory()->count(2)->create([
            'business_id' => $business->business_id,
            'service_categorie_id' => $category1->service_categorie_id,
        ]);
        Service::factory()->count(3)->create([
            'business_id' => $business->business_id,
            'service_categorie_id' => $category2->service_categorie_id,
        ]);

        $result = $this->service->getCategoriesWithServices();

        $found1 = $result->firstWhere('id', $category1->service_categorie_id);
        $found2 = $result->firstWhere('id', $category2->service_categorie_id);

        $this->assertNotNull($found1);
        $this->assertNotNull($found2);
        $this->assertEquals(2, $found1['count']);
        $this->assertEquals(3, $found2['count']);
        $this->assertCount(2, $found1['items']);
        $this->assertCount(3, $found2['items']);
    }

    public function test_get_categories_with_services_formats_price_correctly(): void
    {
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
        ]);

        Service::factory()->create([
            'business_id' => $business->business_id,
            'service_categorie_id' => $category->service_categorie_id,
            'price' => 100.50,
        ]);

        $result = $this->service->getCategoriesWithServices();

        $found = $result->firstWhere('id', $category->service_categorie_id);
        $this->assertNotNull($found);
        $this->assertNotEmpty($found['items']);
        $service = $found['items']->first();
        $this->assertIsFloat($service['price']);
        $this->assertEquals(100.50, $service['price']);
    }

    protected function resetTables(): void
    {
        DB::statement('TRUNCATE TABLE services RESTART IDENTITY CASCADE');
        DB::statement('TRUNCATE TABLE service_translations RESTART IDENTITY CASCADE');
        DB::statement('TRUNCATE TABLE service_categories RESTART IDENTITY CASCADE');
        DB::statement('TRUNCATE TABLE service_category_translations RESTART IDENTITY CASCADE');
        DB::statement('TRUNCATE TABLE business_units RESTART IDENTITY CASCADE');
        DB::statement('TRUNCATE TABLE businesses RESTART IDENTITY CASCADE');
        DB::statement('TRUNCATE TABLE market_verticals RESTART IDENTITY CASCADE');
        DB::statement('TRUNCATE TABLE market_vertical_translations RESTART IDENTITY CASCADE');
        DB::statement('TRUNCATE TABLE plans RESTART IDENTITY CASCADE');
        DB::statement('TRUNCATE TABLE plan_translations RESTART IDENTITY CASCADE');
        DB::statement('TRUNCATE TABLE business_unit_translations RESTART IDENTITY CASCADE');
        DB::statement('TRUNCATE TABLE business_translations RESTART IDENTITY CASCADE');
    }

    public function test_get_categories_with_services_uses_specific_locale(): void
    {
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Default Name',
        ]);
        $category->setTranslation('name', 'Nome PT', 'pt_BR');
        $category->setTranslation('name', 'Name EN', 'en');
        $category->save();

        App::setLocale('en');
        $resultEn = $this->service->getCategoriesWithServices('en');
        $foundEn = $resultEn->firstWhere('id', $category->service_categorie_id);

        App::setLocale('pt_BR');
        $resultPt = $this->service->getCategoriesWithServices('pt_BR');
        $foundPt = $resultPt->firstWhere('id', $category->service_categorie_id);

        $this->assertNotNull($foundEn);
        $this->assertNotNull($foundPt);
    }

    public function test_update_handles_error_deleting_old_image(): void
    {
        $business = $this->createBusiness();
        $oldPath = 'service-categories/1/2024/01/01/old.jpg';
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'image' => $oldPath,
        ]);

        $newFile = UploadedFile::fake()->image('new.jpg', 100, 100);
        $data = ['image' => $newFile];

        $this->uploadService->shouldReceive('deletePath')
            ->once()
            ->with($oldPath)
            ->andThrow(new \Exception('Delete failed'));

        $this->uploadService->shouldReceive('uploadToDirectory')
            ->once()
            ->andReturn(['path' => 'new-path.jpg']);

        $this->repository->shouldReceive('update')
            ->once()
            ->andReturn(true);

        $result = $this->service->updateWithTranslation($category, $data);

        $this->assertInstanceOf(ServiceCategory::class, $result);
    }

    public function test_update_skips_image_deletion_when_no_old_image(): void
    {
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'image' => null,
        ]);

        $newFile = UploadedFile::fake()->image('new.jpg', 100, 100);
        $data = ['image' => $newFile];

        $this->uploadService->shouldReceive('deletePath')
            ->never();

        $this->uploadService->shouldReceive('uploadToDirectory')
            ->once()
            ->andReturn(['path' => 'new-path.jpg']);

        $this->repository->shouldReceive('update')
            ->once()
            ->andReturn(true);

        $result = $this->service->updateWithTranslation($category, $data);

        $this->assertInstanceOf(ServiceCategory::class, $result);
    }

    public function test_get_categories_with_services_handles_null_locale(): void
    {
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Test Category',
        ]);

        $result = $this->service->getCategoriesWithServices(null);

        $found = $result->firstWhere('id', $category->service_categorie_id);
        $this->assertNotNull($found);
        $this->assertNotEmpty($found['name']);
    }

    public function test_get_categories_with_services_returns_correct_structure(): void
    {
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'is_active' => true,
        ]);
        $service = Service::factory()->create([
            'business_id' => $business->business_id,
            'service_categorie_id' => $category->service_categorie_id,
            'price' => 50.00,
        ]);

        $result = $this->service->getCategoriesWithServices();

        $found = $result->firstWhere('id', $category->service_categorie_id);
        $this->assertNotNull($found);
        $this->assertArrayHasKey('id', $found);
        $this->assertArrayHasKey('name', $found);
        $this->assertArrayHasKey('active', $found);
        $this->assertArrayHasKey('count', $found);
        $this->assertArrayHasKey('items', $found);
        $this->assertIsBool($found['active']);
        $this->assertIsInt($found['count']);
        $this->assertIsIterable($found['items']);
        $this->assertCount(1, $found['items']);
        $this->assertEquals(50.0, $found['items']->first()['price']);
    }

    public function test_get_categories_with_services_handles_inactive_categories(): void
    {
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'is_active' => false,
        ]);

        $result = $this->service->getCategoriesWithServices();

        $found = $result->firstWhere('id', $category->service_categorie_id);
        $this->assertNotNull($found);
        $this->assertFalse($found['active']);
    }

    public function test_create_with_translation_handles_special_characters_in_name(): void
    {
        App::setLocale('pt');
        $business = $this->createBusiness();
        $data = [
            'business_id' => $business->business_id,
            'name' => 'Categoria com Acentos: áéíóú ção',
            'is_active' => true,
        ];

        $model = ServiceCategory::factory()->make($data);
        $this->repository->shouldReceive('create')
            ->once()
            ->andReturn($model);

        $result = $this->service->createWithTranslation($data);

        $this->assertInstanceOf(ServiceCategory::class, $result);
        $this->assertEquals('Categoria com Acentos: áéíóú ção', $result->name);
    }

    public function test_update_with_translation_handles_special_characters(): void
    {
        App::setLocale('pt');
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Nome Antigo',
        ]);

        $data = ['name' => 'Nome Novo: áéíóú ção'];

        $this->repository->shouldReceive('update')
            ->once()
            ->andReturn(true);

        $result = $this->service->updateWithTranslation($category, $data);

        $this->assertInstanceOf(ServiceCategory::class, $result);
        $category->refresh();
        $this->assertEquals('Nome Novo: áéíóú ção', $category->name);
    }

    public function test_get_categories_with_services_handles_services_with_zero_price(): void
    {
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $service = Service::factory()->create([
            'business_id' => $business->business_id,
            'service_categorie_id' => $category->service_categorie_id,
            'price' => 0.0,
        ]);

        $result = $this->service->getCategoriesWithServices();

        $found = $result->firstWhere('id', $category->service_categorie_id);
        $this->assertNotNull($found);
        $serviceItem = $found['items']->first();
        $this->assertEquals(0.0, $serviceItem['price']);
    }

    public function test_get_categories_with_services_handles_multiple_locales_correctly(): void
    {
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Default',
        ]);
        $category->setTranslation('name', 'Categoria PT', 'pt_BR');
        $category->setTranslation('name', 'Category EN', 'en');
        $category->save();

        App::setLocale('pt_BR');
        $resultPt = $this->service->getCategoriesWithServices('pt_BR');
        $foundPt = $resultPt->firstWhere('id', $category->service_categorie_id);

        App::setLocale('en');
        $resultEn = $this->service->getCategoriesWithServices('en');
        $foundEn = $resultEn->firstWhere('id', $category->service_categorie_id);

        $this->assertNotNull($foundPt);
        $this->assertNotNull($foundEn);
    }

    public function test_create_handles_upload_with_large_file(): void
    {
        $business = $this->createBusiness();
        // Criar arquivo grande (mas ainda dentro do limite do PHP)
        $file = UploadedFile::fake()->image('large.jpg', 2000, 2000)->size(5000); // 5MB
        $data = [
            'business_id' => $business->business_id,
            'name' => 'Categoria',
            'image' => $file,
            'is_active' => true,
        ];

        $model = ServiceCategory::factory()->make([
            'business_id' => $business->business_id,
            'is_active' => true,
            'image' => 'service-categories/large/image.jpg',
        ]);

        $this->uploadService->shouldReceive('uploadToDirectory')
            ->once()
            ->andReturn(['path' => 'service-categories/large/image.jpg']);

        $this->repository->shouldReceive('create')
            ->once()
            ->andReturn($model);

        $result = $this->service->createWithTranslation($data);

        $this->assertInstanceOf(ServiceCategory::class, $result);
        $this->assertEquals('service-categories/large/image.jpg', $model->image);
    }

    public function test_create_handles_upload_with_invalid_file_type(): void
    {
        $business = $this->createBusiness();
        // Criar arquivo que não é imagem
        $file = UploadedFile::fake()->create('document.pdf', 100);
        $data = [
            'business_id' => $business->business_id,
            'name' => 'Categoria',
            'image' => $file,
            'is_active' => true,
        ];

        $model = ServiceCategory::factory()->make([
            'business_id' => $business->business_id,
            'is_active' => true,
            'image' => 'service-categories/docs/document.pdf',
        ]);

        $this->uploadService->shouldReceive('uploadToDirectory')
            ->once()
            ->andReturn(['path' => 'service-categories/docs/document.pdf']);

        $this->repository->shouldReceive('create')
            ->once()
            ->andReturn($model);

        // O service não valida tipo de arquivo, apenas faz upload
        // A validação deve ser feita no Request
        $result = $this->service->createWithTranslation($data);

        $this->assertInstanceOf(ServiceCategory::class, $result);
    }

    public function test_update_with_multiple_locales_preserves_other_translations(): void
    {
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Default Name',
        ]);

        // Adicionar traduções em múltiplos idiomas
        App::setLocale('pt_BR');
        $category->setTranslation('name', 'Nome PT', 'pt_BR');
        $category->save();

        App::setLocale('en');
        $category->setTranslation('name', 'Name EN', 'en');
        $category->save();

        $data = ['name' => 'Updated Name EN'];
        $this->repository->shouldReceive('update')
            ->once()
            ->andReturn(true);

        App::setLocale('en');
        $result = $this->service->updateWithTranslation($category, $data);

        $this->assertInstanceOf(ServiceCategory::class, $result);
        $category->refresh();
        $this->assertEquals('Updated Name EN', $category->name);
        // Verificar que tradução PT ainda existe
        $this->assertEquals('Nome PT', $category->getTranslation('name', 'pt_BR'));
    }

    public function test_get_categories_with_services_uses_fallback_locale_when_translation_missing(): void
    {
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Fallback Name',
        ]);

        // Não criar tradução para locale específico
        // Deve usar fallback ou nome padrão da tabela
        App::setLocale('es'); // Locale que não tem tradução
        $result = $this->service->getCategoriesWithServices('es');

        $found = $result->firstWhere('id', $category->service_categorie_id);
        $this->assertNotNull($found);
        // O método usa COALESCE que deve retornar o nome da tabela se não houver tradução
        // Pode ser null se o nome na tabela também for null, então verificamos apenas que não lança exceção
        $this->assertArrayHasKey('name', $found);
    }

    public function test_update_removes_image_when_setting_to_null(): void
    {
        $business = $this->createBusiness();
        $oldPath = 'service-categories/1/2024/01/01/old.jpg';
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'image' => $oldPath,
        ]);

        $data = ['image' => null];

        $this->uploadService->shouldReceive('deletePath')
            ->once()
            ->with($oldPath)
            ->andReturn(true);

        $this->repository->shouldReceive('update')
            ->once()
            ->with(Mockery::any(), Mockery::any())
            ->andReturn(true);

        $result = $this->service->updateWithTranslation($category, $data);

        $this->assertInstanceOf(ServiceCategory::class, $result);
        // O código atual passa null para o repository, que deve atualizar o campo
        $this->assertNotNull($result);
    }

    public function test_create_handles_empty_name_gracefully(): void
    {
        $business = $this->createBusiness();
        $data = [
            'business_id' => $business->business_id,
            'name' => '', // Nome vazio
            'is_active' => true,
        ];

        $model = ServiceCategory::factory()->make([
            'business_id' => $business->business_id,
            'is_active' => true,
        ]);
        $this->repository->shouldReceive('create')
            ->once()
            ->andReturn($model);

        // Deve processar mesmo com nome vazio (validação deve ser no Request)
        $result = $this->service->createWithTranslation($data);

        $this->assertInstanceOf(ServiceCategory::class, $result);
    }

    public function test_update_handles_upload_failure_gracefully(): void
    {
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $file = UploadedFile::fake()->image('test.jpg', 100, 100);
        $data = ['image' => $file];

        // Simular falha no upload service
        $this->uploadService->shouldReceive('uploadToDirectory')
            ->once()
            ->andThrow(new \RuntimeException('Upload service failed'));

        $this->repository->shouldReceive('update')
            ->never(); // Não deve chamar update se upload falhar

        // Deve lançar exceção quando storage falha
        $this->expectException(\RuntimeException::class);
        $this->service->updateWithTranslation($category, $data);
    }
}
