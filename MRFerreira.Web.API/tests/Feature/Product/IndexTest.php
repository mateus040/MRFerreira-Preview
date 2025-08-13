<?php

namespace Tests\Feature\Product;

use App\Models\{
    Category,
    Product,
    Provider,
};
use Illuminate\Database\Eloquent\Factories\Sequence;
use PHPUnit\Framework\Attributes\Test;
use Tests\CustomTestCase;

class IndexTest extends CustomTestCase
{
    private const ENDPOINT = '/api/products';

    #[Test]
    public function returnStatusCode200WhenRequestIsSuccessfully(): void
    {
        $response = $this->getJson(self::ENDPOINT);

        $response
            ->assertOk()
            ->assertJsonStructure([
                'data' => [
                    '*' => [
                        'id',
                        'name',
                        'description',
                        'lenght',
                        'height',
                        'depth',
                        'weight',
                        'line',
                        'materials',
                        'photo',
                        'provider',
                        'category',
                    ],
                ],
            ]);
    }

    #[Test]
    public function checkIfTheProductDataWasReturned(): void
    {
        $category = Category::factory()->create();
        $provider = Provider::factory()->create();

        $product = Product::factory()->create([
            'id_provider' => $provider->id,
            'id_category' => $category->id,
        ]);

        $response = $this->getJson(self::ENDPOINT);

        $response->assertJson([
            'data' => [
                [
                    'id' => $product->id,
                    'name' => $product->name,
                    'description' => $product->description,
                    'provider' => [
                        'id' => $provider->id,
                        'name' => $provider->name,
                        'cnpj' => $provider->cnpj,
                        'logo' => $provider->logo,
                        'logo_url' => $provider->logo_url,
                    ],
                    'category' => [
                        'id' => $category->id,
                        'name' => $category->name,
                    ],
                ],
            ],
        ]);
    }

    #[Test]
    public function checkThatTheCorrectNumberOfProductIsReturned(): void
    {
        $quantityProducts = 5;

        Product::factory()
            ->count($quantityProducts)
            ->create();

        $response = $this->getJson(self::ENDPOINT);

        $this->assertCount($quantityProducts, $response->json('data'));
    }

    #[Test]
    public function checkIfDeletedProductsAreNotReturned(): void
    {
        $product = Product::factory()->create();

        $product->delete();

        $response = $this->getJson(self::ENDPOINT);

        $response->assertJsonMissing(['id' => $product->id]);
    }

    #[Test]
    public function checkIfProductsAreReturnedInDescendingOrder(): void
    {
        $products = Product::factory()
            ->count(2)
            ->state(new Sequence(
                ['created_at' => now()->subDays(2)],
                ['created_at' => now()->subDays(1)]
            ))
            ->create();

        $response = $this->getJson(self::ENDPOINT);

        $response->assertJson([
            'data' => [
                [
                    'id' => $products[1]->id,
                    'name' => $products[1]->name,
                ],
                [
                    'id' => $products[0]->id,
                    'name' => $products[0]->name,
                ],
            ]
        ]);
    }

    #[Test]
    public function checkIfProductsFilteredByNameAreReturned(): void
    {
        $product = Product::factory()
            ->count(2)
            ->create();

        $response = $this->getJson(self::ENDPOINT . '?search=' . $product[0]->name);

        $response
            ->assertJson([
                'data' => [
                    [
                        'id' => $product[0]->id,
                        'name' => $product[0]->name,
                    ],
                ],
            ])
            ->assertJsonMissing([
                'id' => $product[1]->id,
                'name' => $product[1]->name,
            ]);
    }

    #[Test]
    public function checkIfOnlyFifteenProductsAreReturnedFirst(): void
    {
        Product::factory()
            ->count(16)
            ->create();

        $response = $this->getJson(self::ENDPOINT);

        $this->assertCount(15, $response->json('data'));
    }
}
