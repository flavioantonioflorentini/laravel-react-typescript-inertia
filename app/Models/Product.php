<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Product extends Model
{
    //

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */

    use HasFactory;
    protected $fillable = [
        'name',
        'description',
        'price',
        'stock',
        'category',
    ];

}
