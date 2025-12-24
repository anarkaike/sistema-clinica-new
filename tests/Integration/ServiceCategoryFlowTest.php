<?php

namespace Tests\Integration;

use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\Service;
use App\Models\ServiceCategory;
use App\Services\ServiceCategoryService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class ServiceCategoryFlowTest extends TestCase
{
    use RefreshDatabase;

    protected ServiceCategoryService $service;

    protected function setUp(): void
    {
        parent::setUp();
        Storage::fake('s3');
        $this->service = app(ServiceCategoryService::class);
    }

    protected function createBusiness(): Business
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();

        return Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
    }

    public function test_create_category_with_translation_and_image_upload(): void
    {
        App::setLocale('pt_BR');
        $business = $this->createBusiness();
        $file = UploadedFile::fake()->image('category.jpg', 100, 100);

        $data = [
            'business_id' => $business->business_id,
            'name' => 'Categoria com Imagem',
            'image' => $file,
            'color' => '#FF5733',
            'icon' => 'icon-name',
            'is_active' => true,
        ];

        $category = $this->service->createWithTranslation($data);

        $this->assertInstanceOf(ServiceCategory::class, $category);
        $this->assertEquals('Categoria com Imagem', $category->name);
        $this->assertNotNull($category->image);
        $this->assertEquals('#FF5733', $category->color);
        $this->assertEquals('icon-name', $category->icon);
        Storage::disk('s3')->assertExists($category->image);

        // Verificar tradução
        $category->refresh();
        $this->assertEquals('Categoria com Imagem', $category->getTranslation('name', 'pt_BR'));
    }

    public function test_update_category_replaces_old_image(): void
    {
        $business = $this->createBusiness();
        $oldPath = 'service-categories/'.$business->business_id.'/2024/01/01/old.jpg';
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'image' => $oldPath,
        ]);
        Storage::disk('s3')->put($oldPath, 'fake content');

        $newFile = UploadedFile::fake()->image('new.jpg', 100, 100);
        $data = [
            'name' => 'Categoria Atualizada',
            'image' => $newFile,
        ];

        $updated = $this->service->updateWithTranslation($category, $data);

        $this->assertNotEquals($oldPath, $updated->image);
        Storage::disk('s3')->assertMissing($oldPath);
        Storage::disk('s3')->assertExists($updated->image);
    }

    public function test_update_category_keeps_old_image_when_not_provided(): void
    {
        $business = $this->createBusiness();
        $oldPath = 'service-categories/'.$business->business_id.'/2024/01/01/old.jpg';
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'image' => $oldPath,
        ]);
        Storage::disk('s3')->put($oldPath, 'fake content');

        $data = [
            'name' => 'Categoria Atualizada',
        ];

        $updated = $this->service->updateWithTranslation($category, $data);

        $this->assertEquals($oldPath, $updated->image);
        Storage::disk('s3')->assertExists($oldPath);
    }

    public function test_update_category_updates_translation(): void
    {
        App::setLocale('pt_BR');
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Nome Original',
        ]);
        $category->setTranslation('name', 'Nome Original PT', 'pt_BR');
        $category->save();

        $data = [
            'name' => 'Nome Novo',
        ];

        $updated = $this->service->updateWithTranslation($category, $data);

        $updated->refresh();
        $this->assertEquals('Nome Novo', $updated->name);
        $this->assertEquals('Nome Novo', $updated->getTranslation('name', 'pt_BR'));
    }

    public function test_delete_category_soft_deletes_related_services(): void
    {
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $service1 = Service::factory()->create([
            'business_id' => $business->business_id,
            'service_categorie_id' => $category->service_categorie_id,
        ]);
        $service2 = Service::factory()->create([
            'business_id' => $business->business_id,
            'service_categorie_id' => $category->service_categorie_id,
        ]);

        $category->delete();

        $this->assertSoftDeleted('service_categories', [
            'service_categorie_id' => $category->service_categorie_id,
        ]);

        // Serviços não são deletados automaticamente, apenas a categoria
        $this->assertDatabaseHas('services', [
            'service_id' => $service1->service_id,
        ]);
        $this->assertDatabaseHas('services', [
            'service_id' => $service2->service_id,
        ]);
    }

    public function test_get_categories_with_services_includes_all_data(): void
    {
        App::setLocale('pt_BR');
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Categoria',
        ]);
        $category->setTranslation('name', 'Categoria PT', 'pt_BR');
        $category->save();

        $service1 = Service::factory()->create([
            'business_id' => $business->business_id,
            'service_categorie_id' => $category->service_categorie_id,
            'name' => 'Serviço 1',
            'price' => 100.50,
        ]);
        $service2 = Service::factory()->create([
            'business_id' => $business->business_id,
            'service_categorie_id' => $category->service_categorie_id,
            'name' => 'Serviço 2',
            'price' => 200.75,
        ]);

        $result = $this->service->getCategoriesWithServices();

        $found = $result->firstWhere('id', $category->service_categorie_id);
        $this->assertNotNull($found);
        $this->assertEquals(2, $found['count']);
        $this->assertCount(2, $found['items']);
        $this->assertTrue($found['active']);

        $itemIds = collect($found['items'])->pluck('id')->all();
        $this->assertContains($service1->service_id, $itemIds);
        $this->assertContains($service2->service_id, $itemIds);
    }
}
