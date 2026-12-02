<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AppSession extends Model
{
    protected $keyType = 'string';

    public $incrementing = false;

    protected $fillable = [
        'id',
        'role',
        'name',
        'email',
        'order_id',
        'user',
    ];

    protected $casts = [
        'user' => 'array',
    ];
}
