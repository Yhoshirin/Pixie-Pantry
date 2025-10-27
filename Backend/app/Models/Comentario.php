<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Comentario extends Model
{
    public $timestamps = false;
    
     protected $fillable = [
        'texto',
        'receta_id',
        'user_id',
        'fecha',
    ];

     public function user()
    {
        return $this->belongsTo(User::class);
    }


      public function receta()
    {
        return $this->belongsTo(Receta::class);
    }

    public function reportes()
    {
        return $this->belongsToMany(User::class, 'comentario_user')
        ->withPivot('razon', 'revisado')
        ->wherePivot('revisado', 0);
    }
}
