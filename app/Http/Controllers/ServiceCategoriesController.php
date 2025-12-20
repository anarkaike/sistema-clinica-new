<?php

namespace App\Http\Controllers;

use App\Services\ServiceCategoryService;
use Inertia\Inertia;

class ServiceCategoriesController
{
    public function __construct(
        protected ServiceCategoryService $serviceCategoryService
    ) {
    }

    public function index()
    {
        $categories = $this->serviceCategoryService->getCategoriesWithServices();

        return Inertia::render('Settings/Procedimentos', [
            'categories' => $categories,
        ]);
    }
}
