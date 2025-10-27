<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Receta extends Model
{
    public $timestamps = false;
    protected $fillable = ['nombre', 'descripcion','imagen','preparacion','dificultad','porciones','estacion_id'];

    public function estacion()
    {
        return $this->belongsTo(Estacion::class);
    }

    public function favoritos()
    {
        return $this->belongsToMany(User::class)->withTimestamps();
    }

    public function favoritedBy()
    {
        return $this->belongsToMany(User::class, 'favoritos', 'receta_id', 'user_id')->withTimestamps();
    }


    public function foodRestrictions()
    {
        return $this->belongsToMany(
            FoodRestriction::class,
            'food_restriction_receta',
            'receta_id',
            'restriction_id'
        );
    }


    public function ingredientes()
    {
        return $this->belongsToMany(
            Ingrediente::class
        )->withPivot('cantidad', 'medida'); // cantidad y unidad
    }

    public function comentarios()
{
    return $this->hasMany(Comentario::class);
}



}
