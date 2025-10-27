<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FoodRestriction extends Model
{
    public $timestamps = false;

      public function recetas()
    {
        return $this->belongsToMany(Receta::class, 'food_restriction_receta', 'food_restriction_id', 'receta_id');
    }

    public function users()
    {
        return $this->belongsToMany(User::class, 'food_restriction_user', 'food_restriction_id', 'user_id');
    }
}
