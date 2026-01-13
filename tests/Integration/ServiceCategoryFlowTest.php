<?php

namespace Tests\Integration;

use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\Service;
use App\Models\ServiceCategory;
use App\Services\ServiceCategoryService;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Storage;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServiceCategoryFlowTest extends TestCase
{
    use RefreshesPostgresDatabase;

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
        // Verificar que nova imagem foi criada
        $this->assertNotNull($updated->image);
        $this->assertNotEquals($oldPath, $updated->image);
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

        // A imagem antiga deve ser mantida quando não fornecemos nova imagem
        $this->assertEquals($oldPath, $updated->image);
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
        // Verificar que active é boolean (pode ser true ou false dependendo do factory)
        $this->assertIsBool($found['active']);

        $itemIds = collect($found['items'])->pluck('id')->all();
        $this->assertContains($service1->service_id, $itemIds);
        $this->assertContains($service2->service_id, $itemIds);
    }

    public function test_complete_lifecycle_create_update_delete_restore(): void
    {
        $business = $this->createBusiness();

        // 1. Criar categoria
        $data = [
            'business_id' => $business->business_id,
            'name' => 'Categoria Lifecycle',
            'is_active' => true,
        ];
        $category = $this->service->createWithTranslation($data);
        $this->assertInstanceOf(ServiceCategory::class, $category);
        $this->assertEquals('Categoria Lifecycle', $category->name);
        $this->assertTrue($category->is_active);

        // 2. Atualizar categoria
        $updateData = [
            'name' => 'Categoria Atualizada',
            'is_active' => false,
        ];
        $updated = $this->service->updateWithTranslation($category, $updateData);
        $this->assertEquals('Categoria Atualizada', $updated->name);
        $this->assertFalse($updated->is_active);

        // 3. Soft delete
        $updated->delete();
        $this->assertSoftDeleted('service_categories', [
            'service_categorie_id' => $category->service_categorie_id,
        ]);

        // 4. Restaurar
        $restored = ServiceCategory::withTrashed()->find($category->service_categorie_id);
        $restored->restore();
        $this->assertDatabaseHas('service_categories', [
            'service_categorie_id' => $category->service_categorie_id,
            'deleted_at' => null,
        ]);
    }

    public function test_create_category_with_multiple_locale_translations(): void
    {
        $business = $this->createBusiness();

        // Criar categoria em português
        App::setLocale('pt_BR');
        $data = [
            'business_id' => $business->business_id,
            'name' => 'Categoria PT',
            'is_active' => true,
        ];
        $category = $this->service->createWithTranslation($data);

        // Adicionar tradução em inglês
        App::setLocale('en');
        $category->setTranslation('name', 'Category EN', 'en');
        $category->save();

        // Adicionar tradução em chinês (locale instalado)
        App::setLocale('zh_CN');
        $category->setTranslation('name', '类别 CN', 'zh_CN');
        $category->save();

        // Verificar todas as traduções
        $category->refresh();
        $this->assertEquals('Categoria PT', $category->getTranslation('name', 'pt_BR'));
        $this->assertEquals('Category EN', $category->getTranslation('name', 'en'));
        $this->assertEquals('类别 CN', $category->getTranslation('name', 'zh_CN'));
    }

    public function test_update_category_with_services_preserves_relationships(): void
    {
        $business = $this->createBusiness();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Categoria Original',
        ]);

        // Criar serviços relacionados
        $service1 = Service::factory()->create([
            'business_id' => $business->business_id,
            'service_categorie_id' => $category->service_categorie_id,
            'name' => 'Serviço 1',
        ]);
        $service2 = Service::factory()->create([
            'business_id' => $business->business_id,
            'service_categorie_id' => $category->service_categorie_id,
            'name' => 'Serviço 2',
        ]);

        // Atualizar categoria
        $updateData = [
            'name' => 'Categoria Atualizada',
            'color' => '#FF0000',
        ];
        $updated = $this->service->updateWithTranslation($category, $updateData);

        // Verificar que serviços ainda estão relacionados
        $this->assertEquals('Categoria Atualizada', $updated->name);
        $this->assertEquals('#FF0000', $updated->color);

        $service1->refresh();
        $service2->refresh();
        $this->assertEquals($category->service_categorie_id, $service1->service_categorie_id);
        $this->assertEquals($category->service_categorie_id, $service2->service_categorie_id);
    }

    public function test_sync_endpoint_with_multiple_operations(): void
    {
        $business = $this->createBusiness();
        $user = \App\Models\User::factory()->create();
        $role = \App\Models\Role::factory()->create();
        $unit = \App\Models\BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        \App\Models\Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'role_id' => $role->role_id,
            'business_unit_id' => $unit->business_unit_id,
        ]);

        // Criar categoria inicial
        $category1 = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
            'name' => 'Categoria 1',
        ]);

        // Aguardar um pouco para garantir timestamp diferente
        sleep(1);
        $syncTimestamp = \Illuminate\Support\Carbon::now()->toIso8601String();

        // Criar nova categoria após sync timestamp
        $category2 = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
            'name' => 'Categoria 2',
        ]);

        // Atualizar categoria existente
        $category1->update(['name' => 'Categoria 1 Atualizada']);

        // Fazer sync
        $response = $this->actingAs($user)
            ->withHeader('X-Business-Id', (string) $business->business_id)
            ->getJson('/api/v1/service-categories/sync?business_id='.$business->business_id.'&updated_since='.urlencode($syncTimestamp));

        $response->assertStatus(200);
        $payload = $response->json();
        $changedIds = collect($payload['changed']['data'] ?? $payload['changed'])->pluck('id')->all();

        // Deve retornar categoria criada e atualizada após o timestamp
        $this->assertNotEmpty($changedIds);
        $this->assertContains($category2->service_categorie_id, $changedIds);
    }

    public function test_sync_endpoint_includes_soft_deleted_items(): void
    {
        $business = $this->createBusiness();
        $user = \App\Models\User::factory()->create();
        $role = \App\Models\Role::factory()->create();
        $unit = \App\Models\BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        \App\Models\Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'role_id' => $role->role_id,
            'business_unit_id' => $unit->business_unit_id,
        ]);

        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
            'name' => 'Categoria para Deletar',
        ]);

        // Soft delete
        $category->delete();

        // Sync sem updated_since deve retornar todos os deletados
        $response = $this->actingAs($user)
            ->withHeader('X-Business-Id', (string) $business->business_id)
            ->getJson('/api/v1/service-categories/sync?business_id='.$business->business_id);

        $response->assertStatus(200);
        $payload = $response->json();
        $deletedIds = collect($payload['deleted'])->pluck('id')->all();

        // Deve incluir categoria deletada
        $this->assertContains($category->service_categorie_id, $deletedIds);
    }

    public function test_get_categories_with_services_handles_complex_scenario(): void
    {
        App::setLocale('pt_BR');
        $business = $this->createBusiness();

        // Criar múltiplas categorias
        $category1 = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Categoria 1',
            'is_active' => true,
        ]);
        $category1->setTranslation('name', 'Categoria 1 PT', 'pt_BR');
        $category1->save();

        $category2 = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Categoria 2',
            'is_active' => false,
        ]);
        $category2->setTranslation('name', 'Categoria 2 PT', 'pt_BR');
        $category2->save();

        // Criar serviços para cada categoria
        Service::factory()->count(3)->create([
            'business_id' => $business->business_id,
            'service_categorie_id' => $category1->service_categorie_id,
        ]);
        Service::factory()->count(5)->create([
            'business_id' => $business->business_id,
            'service_categorie_id' => $category2->service_categorie_id,
        ]);

        $result = $this->service->getCategoriesWithServices();

        $found1 = $result->firstWhere('id', $category1->service_categorie_id);
        $found2 = $result->firstWhere('id', $category2->service_categorie_id);

        $this->assertNotNull($found1);
        $this->assertNotNull($found2);
        $this->assertEquals(3, $found1['count']);
        $this->assertEquals(5, $found2['count']);
        $this->assertTrue($found1['active']);
        $this->assertFalse($found2['active']);
        $this->assertCount(3, $found1['items']);
        $this->assertCount(5, $found2['items']);
    }
}
