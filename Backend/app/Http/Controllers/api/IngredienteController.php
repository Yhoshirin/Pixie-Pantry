<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\Ingrediente;
use Illuminate\Http\Request;

class IngredienteController extends Controller
{
    public function buscar(Request $request)
    {
        $search = $request->query('search');

        if (!$search || strlen($search) < 1) {
            return response()->json([]); // evitar búsquedas vacías o de una letra
        }

        $ingredientes = Ingrediente::where('nombre', 'like', $search . '%')
            ->orderBy('nombre')
            ->limit(10)
            ->pluck('nombre');

        return response()->json($ingredientes);
    }
}
