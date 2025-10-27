<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RecetaSugerida extends Model
{
    protected $table = 'recetas_sugeridas';
    protected $fillable = ['receta_id', 'fecha', 'estacion_id'];
    public $timestamps = false;

        public function receta()
    {
        return $this->belongsTo(Receta::class);
    }

}
