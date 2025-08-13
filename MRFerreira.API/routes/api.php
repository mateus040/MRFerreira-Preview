<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\{
    Card\CardController,
    Product\ProductController,
    Category\CategoryController,
    Provider\ProviderController,
    User\AuthController,
    User\UserController,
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

Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::prefix('/users')->group(function () {
        Route::get('/', [UserController::class, 'index']);
        Route::post('/', [UserController::class, 'store']);
        Route::patch('/', [UserController::class, 'patch']);
        Route::delete('/', [UserController::class, 'destroy']);

        Route::put('/change-password', [UserController::class, 'changePassword']);

        Route::prefix('/{user}')->group(function () {
            Route::get('/', [UserController::class, 'show']);
        });
    });

    Route::prefix('/categories')->group(function () {
        Route::get('/', [CategoryController::class, 'index']);
        Route::post('/', [CategoryController::class, 'store']);

        Route::prefix('/{category}')->group(function () {
            Route::get('/', [CategoryController::class, 'show']);
            Route::put('/', [CategoryController::class, 'update']);
            Route::delete('/', [CategoryController::class, 'destroy']);
        });
    });

    Route::prefix('/providers')->group(function () {
        Route::get('/', [ProviderController::class, 'index']);
        Route::post('/', [ProviderController::class, 'store']);

        Route::prefix('/{provider}')->group(function () {
            Route::get('/', [ProviderController::class, 'show']);
            Route::put('/', [ProviderController::class, 'update']);
            Route::delete('/', [ProviderController::class, 'destroy']);
        });
    });

    Route::prefix('/products')->group(function () {
        Route::get('/', [ProductController::class, 'index']);
        Route::post('/', [ProductController::class, 'store']);

        Route::prefix('/{product}')->group(function () {
            Route::get('/', [ProductController::class, 'show']);
            Route::put('/', [ProductController::class, 'update']);
            Route::delete('/', [ProductController::class, 'destroy']);
        });
    });

    Route::get('/cards', [CardController::class, 'index']);
});
