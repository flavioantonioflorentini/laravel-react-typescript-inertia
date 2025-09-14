<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Product;

class ProductsTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //
        Product::create([
            'name' => 'Sample Product 1',
            'description' => 'This is a description for Sample Product 1.',
            'price' => 19.99,
            'stock' => 100,
            'category' => 'Category A',
        ]);

                Product::create([
            'name' => 'Sample Product 2',
            'description' => 'This is a description for Sample Product 2.',
            'price' => 19.99,
            'stock' => 100,
            'category' => 'Category B',
        ]);

                Product::create([
            'name' => 'Sample Product 3',
            'description' => 'This is a description for Sample Product 3.',
            'price' => 19.99,
            'stock' => 100,
            'category' => 'Category C',
        ]);

                Product::create([
            'name' => 'Sample Product 4',
            'description' => 'This is a description for Sample Product 4.',
            'price' => 19.99,
            'stock' => 100,
            'category' => 'Category A',
        ]);

                Product::create([
            'name' => 'Sample Product 5',
            'description' => 'This is a description for Sample Product 5.',
            'price' => 19.99,
            'stock' => 100,
            'category' => 'Category B',
        ]);
    }
}
