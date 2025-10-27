<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RecetaDelDia extends Model
{
    protected $table = 'receta_del_dia';
    protected $fillable = ['receta_id', 'fecha'];
    public $timestamps = false;

        public function receta()
    {
        return $this->belongsTo(Receta::class);
    }

}
