<?php

namespace Tests\Feature\Cards;

use App\Models\{
    Category,
    Provider,
    Product,
    User,
};
use Illuminate\Auth\Middleware\Authenticate;
use PHPUnit\Framework\Attributes\Test;
use Tests\CustomTestCase;

class IndexTest extends CustomTestCase
{
    private const ENDPOINT = '/api/cards';

    #[Test]
    public function returnStatusCode200WhenRequestIsSuccessfully(): void
    {
        $response = $this
            ->withoutMiddleware(Authenticate::class)
            ->getJson(self::ENDPOINT);

        $response
            ->assertOk()
            ->assertJsonStructure([
                'data' => [
                    'products_count',
                    'providers_count',
                    'categories_count',
                    'users_count',
                ],
            ]);
    }

    #[Test]
    public function returnStatusCode401WhenRequestWithoutValidToken(): void
    {
        $response = $this->getJson(self::ENDPOINT);

        $response->assertUnauthorized();
    }

    #[Test]
    public function checkIfTheQuantityOfEachItemIsReturned(): void
    {
        $category = Category::factory()->create();
        $provider = Provider::factory()->create();
        $product = Product::factory()->create();
        $user = User::factory()->create();

        $response = $this
            ->withoutMiddleware(Authenticate::class)
            ->getJson(self::ENDPOINT);

        $response->assertJson([
            'data' => [
                'products_count' => $product->count(),
                'providers_count' => $provider->count(),
                'categories_count' => $category->count(),
                'users_count' => $user->count(),
            ],
        ]);
    }

    #[Test]
    public function checkIfZeroIsReturnedWhenThereIsNoItem(): void {
        $response = $this
            ->withoutMiddleware(Authenticate::class)
            ->getJson(self::ENDPOINT);

        $response->assertJson([
            'data' => [
                'products_count' => 0,
                'providers_count' => 0,
                'categories_count' => 0,
                'users_count' => 0,
            ],
        ]);
    }
}
