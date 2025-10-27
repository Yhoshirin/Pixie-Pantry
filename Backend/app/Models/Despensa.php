<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Despensa extends Model
{
    protected $fillable = ['nombre', 'user_id','apariencia'];
    public $timestamps = false;

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function ingredientes()
{
    return $this->belongsToMany(Ingrediente::class, 'despensa_ingrediente');
}

}
