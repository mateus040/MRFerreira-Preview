<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\{
    ProductController,
    ContactController,
    Category\CategoryController,
    Provider\ProviderController,
    Provider\ProductController as ProviderProductController,
    Category\ProductController as CategoryProductController,
};

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::prefix('/categories')->group(function () {
    Route::get('/', [CategoryController::class, 'index']);
    Route::get('/{category}', [CategoryController::class, 'show']);
});

Route::prefix('/products')->group(function () {
    Route::get('/', [ProductController::class, 'index']);
    Route::get('/{product}', [ProductController::class, 'show']);
});

Route::prefix('/providers')->group(function () {
    Route::get('/', [ProviderController::class, 'index']);
    Route::get('/{provider}', [ProviderController::class, 'show']);
});

Route::get('/providers/{provider}/products', [ProviderProductController::class, 'index']);
Route::get('/categories/{category}/products', [CategoryProductController::class, 'index']);

Route::post('/send-email', [ContactController::class, 'sendEmail']);
