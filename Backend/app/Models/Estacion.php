<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Estacion extends Model
{
    public $timestamps = false;
    protected $table = 'estaciones';

    public function recetas()
{
    return $this->hasMany(Receta::class);
}
}
