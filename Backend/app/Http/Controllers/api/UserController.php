<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\FoodRestriction;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class UserController extends Controller
{
    public function getAllergenos()
    {
        $allergenos = FoodRestriction::all(['id', 'nombre']);
        return response()->json($allergenos);
    }

    public function getUserAllergenos()
    {
        $user = Auth::user();
        // Devolvemos los IDs ya seleccionados por el usuario
        $restricciones = $user->restricciones()->pluck('food_restrictions.id');
        return response()->json($restricciones); // [1, 3, 4]
    }

    public function addAlergeno(Request $request)
    {
        $user = Auth::user();
        $id = $request->input('id');
        if ($id && !$user->restricciones->contains($id)) {
            $user->restricciones()->attach($id);
        }
        return response()->json(['status' => 'ok']);
    }

    public function removeAlergeno(Request $request)
    {
        $user = Auth::user();
        $id = $request->input('id');
        if ($id && $user->restricciones->contains($id)) {
            $user->restricciones()->detach($id);
        }
        return response()->json(['status' => 'ok']);
    }

    public function update(Request $request)
    {
        $user = auth()->user();

        $validated = $request->validate([
            'nick' => 'required|string|min:3|max:255|unique:users,nick,' . $user->id,
            'nombre' => 'required|string|min:3|max:255',
            'apellido' => 'required|string|min:3|max:255',
            'avatar' => 'nullable|string',
            // No validamos email, no se actualiza
        ]);

        $user->nick = $validated['nick'];
        $user->nombre = $validated['nombre'];
        $user->apellido = $validated['apellido'];
        $user->avatar = $validated['avatar'] ?? $user->avatar;

        $user->save();

        return response()->json([
            'message' => 'Perfil actualizado con éxito',
            'user' => $user
        ]);
    }


    public function checkNick(Request $request)
    {
        $user = auth()->user();
        $nick = $request->query('nick');

        if (!$nick) {
            return response()->json(['error' => 'Nick is required'], 400);
        }

        $exists = User::where('nick', $nick)
            ->where('id', '!=', $user->id)
            ->exists();

        return response()->json(['available' => !$exists]);
    }
}
