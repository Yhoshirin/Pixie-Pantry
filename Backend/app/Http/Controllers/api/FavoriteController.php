<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\Favorito;
use App\Models\Receta;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class FavoriteController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'receta_id' => 'required|exists:recetas,id',
        ]);

        $user = $request->user();
        // Verificar si ya existe para no duplicar
        $existe = Favorito::where('user_id', $user->id)
            ->where('receta_id', $request->receta_id)
            ->exists();

        if ($existe) {
            return response()->json(['message' => 'Ya está en favoritos'], 200);
        }

        Favorito::create([
            'user_id' => $user->id,
            'receta_id' => $request->receta_id,
        ]);

        return response()->json(['message' => 'Añadido a favoritos'], 201);
    }

    public function destroy($receta_id, Request $request)
    {
        $user = $request->user();

        DB::table('favoritos')
            ->where('user_id', $user->id)
            ->where('receta_id', $receta_id)
            ->delete();

        return response()->json(['message' => 'Receta eliminada de favoritos'], 200);
    }



    public function check(Request $request)
    {
        $request->validate([
            'receta_id' => 'required|exists:recetas,id',
        ]);

        $user = $request->user();

        $isFavorite = Favorito::where('user_id', $user->id)
            ->where('receta_id', $request->receta_id)
            ->exists();

        return response()->json(['isFavorite' => $isFavorite]);
    }


    public function index()
    {
        $user = Auth::user();

        // Obtener las recetas favoritas del usuario autenticado
        $favoritas = Receta::whereHas('favoritedBy', function ($query) use ($user) {
            $query->where('user_id', $user->id);
        })->get();

        return response()->json($favoritas);
    }
}
