<?php

namespace App\Support;

class Money
{
    public static function rupiah(int|float|null $value): string
    {
        return 'Rp'.number_format((int) $value, 0, ',', '.');
    }
}
