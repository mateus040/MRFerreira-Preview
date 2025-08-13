<?php

namespace Tests\Feature\Product;

use App\Models\{
    Category,
    Product,
    Provider,
};
use PHPUnit\Framework\Attributes\Test;
use Tests\CustomTestCase;

class ShowTest extends CustomTestCase
{
    private const ENDPOINT = '/api/products';

    #[Test]
    public function returnStatusCode200WhenRequestIsSuccessfully(): void
    {
        $category = Category::factory()->create();
        $provider = Provider::factory()->create();

        $product = Product::factory()->create([
            'id_provider' => $provider->id,
            'id_category' => $category->id,
        ]);

        $response = $this->getJson(self::ENDPOINT . '/' . $product->id);

        $response
            ->assertOk()
            ->assertJson([
                'data' => [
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
            ]);
    }

    #[Test]
    public function returnStatusCode404IfProductNotExists(): void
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
}
