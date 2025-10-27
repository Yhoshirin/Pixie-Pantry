<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;


class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasApiTokens, HasFactory, Notifiable;
    public $timestamps = false;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = ['nick', 'nombre', 'apellido', 'email', 'password', 'avatar'];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }
    public function favoritos()
    {
        return $this->belongsToMany(Receta::class)->withTimestamps();
    }

    public function restricciones()
    {
        return $this->belongsToMany(
            FoodRestriction::class,
            'food_restriction_user', // nombre de la tabla intermedia
            'user_id',               // columna que representa al usuario
            'restriction_id'
        );         // columna que representa al alérgeno);
    }

    public function despensas()
    {
        return $this->hasMany(Despensa::class);
    }

    public function comentarios()
    {
        return $this->hasMany(Comentario::class);
    }

    public function comentariosReportados()
    {
        return $this->belongsToMany(Comentario::class, 'comentario_user');
    }


}
