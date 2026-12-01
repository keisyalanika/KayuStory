<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $keyType = 'int';

    public $incrementing = false;

    protected $fillable = ['id', 'data'];

    protected $casts = ['data' => 'array'];
}
