<?php

namespace Tests\Feature\Category;

use App\Models\Category;
use Illuminate\Auth\Middleware\Authenticate;
use PHPUnit\Framework\Attributes\Test;
use Tests\CustomTestCase;

class ShowTest extends CustomTestCase
{
    private const ENDPOINT = '/api/categories';

    #[Test]
    public function returnStatusCode200WhenRequestIsSuccessfully(): void
    {
        $category = Category::factory()->create();

        $response = $this
            ->withoutMiddleware(Authenticate::class)
            ->getJson(self::ENDPOINT . '/' . $category->id);

        $response
            ->assertOk()
            ->assertJson([
                'data' => [
                    'id' => $category->id,
                    'name' => $category->name,
                    'created_at' => $category->created_at->toDateTimeLocalString(),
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
    public function returnStatusCode404IfCategoryNotExists(): void
    {
        $response = $this
            ->withoutMiddleware(Authenticate::class)
            ->getJson(self::ENDPOINT . '/0');

        $response->assertNotFound();
    }
}
