<?php

namespace Tests\Feature\Category;

use App\Models\Category;
use Generator;
use Illuminate\Auth\Middleware\Authenticate;
use Illuminate\Database\Eloquent\Factories\Sequence;
use PHPUnit\Framework\Attributes\{
    DataProvider,
    Test,
};
use Tests\CustomTestCase;

class IndexTest extends CustomTestCase
{
    private const ENDPOINT = '/api/categories';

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
                    '*' => [
                        'id',
                        'name',
                    ],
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
    public function checkIfTheCategoryDataWasReturned(): void
    {
        $category = Category::factory()->create();

        $response = $this
            ->withoutMiddleware(Authenticate::class)
            ->getJson(self::ENDPOINT);

        $response
            ->assertJson([
                'data' => [
                    [
                        'id' => $category->id,
                        'name' => $category->name,
                        'created_at' => $category->created_at->toDateTimeLocalString(),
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

        $response = $this
            ->withoutMiddleware(Authenticate::class)
            ->getJson(self::ENDPOINT);

        $this->assertCount($quantityCategories, $response->json('data'));
    }

    #[Test]
    public function checkIfDeletedCategoriesAreNotReturned(): void
    {
        $category = Category::factory()->create();

        $category->delete();

        $response = $this
            ->withoutMiddleware(Authenticate::class)
            ->getJson(self::ENDPOINT);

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

        $response = $this
            ->withoutMiddleware(Authenticate::class)
            ->getJson(self::ENDPOINT);

        $response->assertJson([
            'data' => [
                [
                    'id' => $categories[1]->id,
                    'name' => $categories[1]->name,
                    'created_at' => $categories[1]->created_at->toDateTimeLocalString(),
                ],
                [
                    'id' => $categories[0]->id,
                    'name' => $categories[0]->name,
                    'created_at' => $categories[0]->created_at->toDateTimeLocalString(),
                ],
            ]
        ]);
    }

    public static function assertPaginationWhenPerPageIsValidProvider(): Generator
    {
        yield 'valid per page' => [
            15,
            15,
        ];

        yield 'per page above limit' => [
            101,
            100
        ];

        yield 'per page below the minimum' => [
            9,
            10
        ];
    }

    #[Test]
    #[DataProvider('assertPaginationWhenPerPageIsValidProvider')]
    public function checkIfTheNumberOfOfficesIsReturnedBasedOnPerPage(int $perPage, int $expected): void
    {
        $response = $this
            ->withoutMiddleware(Authenticate::class)
            ->getJson(self::ENDPOINT . "?per_page=$perPage");

        $response->assertJsonPath('meta.per_page', $expected);
    }
}
