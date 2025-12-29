<?php

namespace Database\Factories;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Sale;
use App\Models\Transaction;
use Illuminate\Database\Eloquent\Factories\Factory;

class TransactionFactory extends Factory
{
    protected $model = Transaction::class;

    public function definition(): array
    {
        return [
            'business_id' => null,
            'business_unit_id' => null,
            'sale_id' => null,
            'amount' => fake()->randomFloat(2, 50, 1000),
            'payment_method' => fake()->randomElement(['cash', 'card', 'pix']),
            'transaction_date' => now(),
            'external_payment_id' => fake()->uuid(),
            'status_lookup_id' => null,
            'created_by' => null,
            'updated_by' => null,
            'deleted_by' => null,
        ];
    }

    public function configure(): static
    {
        $callback = function (Transaction $transaction) {
            $sale = $transaction->sale_id ? Sale::find($transaction->sale_id) : null;

            if (! $sale) {
                $sale = Sale::factory()->create();
                $transaction->sale_id = $sale->sale_id;
            }

            $transaction->business_id ??= $sale->business_id;
            $transaction->business_unit_id ??= $sale->business_unit_id;
        };

        return $this->afterMaking($callback)->afterCreating(function (Transaction $transaction) use ($callback) {
            $callback($transaction);
            $transaction->save();
        });
    }
}
