<?php

namespace Tests\Feature\Category;

use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Sequence;
use PHPUnit\Framework\Attributes\Test;
use Tests\CustomTestCase;

class IndexTest extends CustomTestCase
{
    private const ENDPOINT = '/api/categories';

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
                    ],
                ],
            ]);
    }

    #[Test]
    public function checkIfTheCategoryDataWasReturned(): void
    {
        $category = Category::factory()->create();

        $response = $this->getJson(self::ENDPOINT);

        $response
            ->assertJson([
                'data' => [
                    [
                        'id' => $category->id,
                        'name' => $category->name,
                    ],
                ],
            ]);
    }

    #[Test]
    public function checkThatTheCorrectNumberOfCategoriesIsReturned(): void
    {
        $quantityCategories = 5;

        Category::factory()
            ->count($quantityCategories)
            ->create();

        $response = $this->getJson(self::ENDPOINT);

        $this->assertCount($quantityCategories, $response->json('data'));
    }

    #[Test]
    public function checkIfDeletedCategoriesAreNotReturned(): void
    {
        $category = Category::factory()->create();

        $category->delete();

        $response = $this->getJson(self::ENDPOINT);

        $response->assertJsonMissing(['id' => $category->id]);
    }

    #[Test]
    public function checkIfCategoriesAreReturnedInDescendingOrder(): void
    {
        $categories = Category::factory()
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
                    'id' => $categories[1]->id,
                    'name' => $categories[1]->name,
                ],
                [
                    'id' => $categories[0]->id,
                    'name' => $categories[0]->name,
                ],
            ]
        ]);
    }
}
