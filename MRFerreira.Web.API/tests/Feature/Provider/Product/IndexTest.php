<?php

namespace Tests\Feature\Provider\Product;

use App\Models\{
    Provider,
    Product,
};
use Illuminate\Database\Eloquent\Factories\Sequence;
use PHPUnit\Framework\Attributes\Test;
use Tests\CustomTestCase;

class IndexTest extends CustomTestCase
{
    private const ENDPOINT = '/api/providers';

    #[Test]
    public function returnStatusCode200WhenRequestIsSuccessfully(): void
    {
        $provider = Provider::factory()->create();

        $response = $this->getJson(self::ENDPOINT . '/' . $provider->id . '/products');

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
    public function returnStatusCode404IfProviderNotExists(): void
    {
        $response = $this->getJson(self::ENDPOINT . '/0');

        $response
            ->assertNotFound()
            ->assertJson(
                [
                    'message' => __('exceptions.not_found'),
                ],
            );
    }

    #[Test]
    public function checkIfTheProductDataFromTheProviderWasReturned(): void
    {
        $provider = Provider::factory()->create();
        $product = Product::factory()->create([
            'id_provider' => $provider->id,
        ]);

        $response = $this->getJson(self::ENDPOINT . '/' . $provider->id . '/products');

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
                        'id' => $product->category->id,
                        'name' => $product->category->name,
                    ],
                ],
            ],
        ]);
    }

    #[Test]
    public function checkThatTheCorrectNumberOfProductFromTheProviderIsReturned(): void
    {
        $quantityProducts = 5;

        $provider = Provider::factory()->create();
        Product::factory()
            ->count($quantityProducts)
            ->create([
                'id_provider' => $provider->id,
            ]);

        $response = $this->getJson(self::ENDPOINT . '/' . $provider->id . '/products');

        $this->assertCount($quantityProducts, $response->json('data'));
    }

    #[Test]
    public function checkIfOnlyProductsFromTheQueryProviderAreReturned(): void
    {
        $provider = Provider::factory()->create();

        $products = Product::factory()
            ->count(2)
            ->state(new Sequence(
                ['id_provider' => $provider->id],
                ['id_provider' => Provider::factory()],
            ))
            ->create();

        $response = $this->getJson(self::ENDPOINT . '/' . $provider->id . '/products');

        $response
            ->assertJsonFragment(['id' => $products[0]->id])
            ->assertJsonMissing(['id' => $products[1]->id]);
    }

    #[Test]
    public function checkIfProductsTheProviderAreReturnedInDescendingOrder(): void
    {
        $provider = Provider::factory()->create();

        $products = Product::factory()
            ->count(2)
            ->state(new Sequence(
                ['created_at' => now()->subDays(2)],
                ['created_at' => now()->subDays(1)]
            ))
            ->create([
                'id_provider' => $provider->id,
            ]);

        $response = $this->getJson(self::ENDPOINT . '/' . $provider->id . '/products');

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
    public function checkIfProviderProductsFilteredByNameAreReturned()
    {
        $provider = Provider::factory()->create();

        $products = Product::factory()
            ->count(2)
            ->create([
                'id_provider' => $provider->id,
            ]);

        $response = $this->getJson(self::ENDPOINT . '/' . $provider->id . '/products?search=' . $products[0]->name);

        $response
            ->assertJson([
                'data' => [
                    [
                        'id' => $products[0]->id,
                        'name' => $products[0]->name,
                    ],
                ],
            ])
            ->assertJsonMissing([
                'id' => $products[1]->id,
                'name' => $products[1]->name,
            ]);
    }

    #[Test]
    public function checkIfOnlyFifteenProviderProductsAreReturnedFirst(): void
    {
        $provider = Provider::factory()->create();

        Product::factory()
            ->count(16)
            ->create([
                'id_provider' => $provider->id,
            ]);

        $response = $this->getJson(self::ENDPOINT . '/' . $provider->id . '/products');

        $this->assertCount(15, $response->json('data'));
    }

    #[Test]
    public function checkIfEmptyIsReturnedWhenTheProviderHasNoProducts(): void
    {
        $provider = Provider::factory()->create();

        $response = $this->getJson(self::ENDPOINT . '/' . $provider->id . '/products');

        $this->assertEmpty($response->json('data'));
    }
}
