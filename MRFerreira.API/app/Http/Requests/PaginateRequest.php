<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class PaginateRequest extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules()
    {
        return [
            'per_page' => [
                'nullable',
                'integer',
                'min:10',
                'max:100',
            ],
        ];
    }

    protected function prepareForValidation()
    {
        if ($this->has('per_page')) {
            $perPage = $this->get('per_page');

            if ($perPage < 10) {
                $perPage = 10;
            } elseif ($perPage > 100) {
                $perPage = 100;
            }

            $this->merge(['per_page' => $perPage]);
        }
    }
}
