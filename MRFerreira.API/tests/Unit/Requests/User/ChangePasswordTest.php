<?php

namespace Tests\Unit\Requests\User;

use App\Http\Requests\User\ChangePasswordRequest;
use Generator;
use Illuminate\Support\Facades\Validator;
use PHPUnit\Framework\Attributes\{
    DataProvider,
    Test,
};
use Tests\CustomTestCase;

class ChangePasswordTest extends CustomTestCase
{
    private ChangePasswordRequest $request;

    protected function setUp(): void
    {
        parent::setUp();

        $this->request = new ChangePasswordRequest();
    }

    #[Test]
    public function checkIfValidatorNotFailWhenOnlyMandatoryDataSend(): void
    {
        $password = fake()->password(6, 6);

        $dataToPassValidation = [
            'old_password' => self::PASSWORD,
            'password' => $password,
            'password_confirmation' => $password,
        ];

        $validator = Validator::make(
            $dataToPassValidation,
            $this->request->rules(),
        );

        $this->assertFalse($validator->fails());
    }

    public static function validValuesForSpecificFields(): Generator
    {
        $minSizePassword = fake()->password(6, 6);

        yield 'min size' => [
            [
                'old_password' => fake()->password(6, 6),
                'password' => $minSizePassword,
                'password_confirmation' => $minSizePassword,
            ],
            [
                'old_password',
                'password',
                'password_confirmation',
            ],
        ];

        yield 'required' => [
            [
                'old_password' => fake()->password(6, 6),
                'password' => $minSizePassword,
                'password_confirmation' => $minSizePassword,
            ],
            [
                'old_password',
                'password',
                'password_confirmation',
            ],
        ];
    }

    #[Test]
    #[DataProvider('validValuesForSpecificFields')]
    public function assertThatValidatorDoesNotFailWhenTheFollowingRuleIsTested(
        array $data,
        array $fieldsWithoutError,
    ): void {
        $validator = Validator::make(
            $data,
            $this->request->rules(),
        );

        $errors = $validator
            ->errors()
            ->toArray();
        $errorKeys = array_keys($errors);

        $this->assertEmpty(array_intersect($fieldsWithoutError, $errorKeys));
    }

    public static function invalidValuesForSpecificFields(): Generator
    {
        yield 'min size' => [
            [
                'old_password' => fake()->password(5, 5),
                'password' => fake()->password(5, 5),
            ],
            [
                'old_password',
                'password',
            ],
        ];

        yield 'null' => [
            [
                'old_password' => null,
                'password' => null,
                'password_confirmation' => null,
            ],
            [
                'old_password',
                'password',
                'password_confirmation',
            ],
        ];

        yield 'empty' => [
            [
                'old_password' => '',
                'password' => '',
                'password_confirmation' => '',
            ],
            [
                'old_password',
                'password',
                'password_confirmation',
            ],
        ];

        yield 'missing' => [
            [],
            [
                'old_password',
                'password',
                'password_confirmation',
            ],
        ];
    }

    #[Test]
    #[DataProvider('invalidValuesForSpecificFields')]
    public function assertThatValidatorFailWhenTheFollowingRuleIsTested(
        array $data,
        array $fieldsWithError,
    ): void {
        $validator = Validator::make(
            $data,
            $this->request->rules(),
        );

        $errors = $validator
            ->errors()
            ->toArray();
        $errorKeys = array_keys($errors);

        $this->assertCount(
            count($fieldsWithError),
            array_intersect($fieldsWithError, $errorKeys)
        );
    }
}
