<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\Despensa;
use App\Models\Receta;
use App\Models\Ingrediente;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\DB;

class PantryController extends Controller
{

    public function index(Request $request)
    {
        $user = $request->user();
        return response()->json($user->despensas);
    }


    public function store(Request $request)
    {
            $request->validate([
            'nombre' => [
                'required',
                'string',
                'max:50',
                Rule::unique('despensas')->where(function ($query) use ($request) {
                    return $query->where('user_id', $request->user()->id);
                }),
            ],
        ]);

        $user = auth()->user();

        $pantry = new Despensa();
        $pantry->nombre = $request->nombre;
        $pantry->user_id = $user->id;
        $pantry->save();

        return response()->json($pantry, 201);
    }

    public function destroy($id)
    {
        $user = auth()->user();

        $pantry = Despensa::where('id', $id)->where('user_id', $user->id)->first();

        if (!$pantry) {
            return response()->json(['message' => 'Despensa no encontrada'], 404);
        }

        $pantry->delete();

        return response()->json(['message' => 'Despensa eliminada con éxito']);
    }

    public function addIngrediente(Request $request)
    {
        $request->validate([
            'ingredient' => 'required|string',
            'pantry_id' => 'required|exists:despensas,id',
        ]);

        $user = auth()->user();
        $ingredientName = $request->ingredient;
        $pantryId = $request->pantry_id;

        // Verificar que la despensa pertenece al usuario
        $despensa = Despensa::where('id', $pantryId)
            ->where('user_id', $user->id)
            ->first();

        if (!$despensa) {
            return response()->json(['error' => 'Unauthorized pantry'], 403);
        }

        // Buscar el ingrediente existente
        $ingrediente = Ingrediente::where('nombre', $ingredientName)->first();

        if (!$ingrediente) {
            return response()->json(['error' => 'Ingredient not found'], 404);
        }

        // Verificar si ya está en la despensa
        $exists = DB::table('despensa_ingrediente')
            ->where('despensa_id', $despensa->id)
            ->where('ingrediente_id', $ingrediente->id)
            ->exists();

        if (!$exists) {
            DB::table('despensa_ingrediente')->insert([
                'despensa_id' => $despensa->id,
                'ingrediente_id' => $ingrediente->id,
            ]);
        }

        return response()->json(['message' => 'Ingredient added successfully']);
    }

    public function removeIngrediente(Request $request)
    {
        $request->validate([
            'ingredient' => 'required|string',
            'pantry_id' => 'required|exists:despensas,id'
        ]);

        $user = auth()->user();
        $pantryId = $request->pantry_id;
        $ingredientName = $request->ingredient;

        $despensa = Despensa::where('id', $pantryId)
            ->where('user_id', $user->id)
            ->first();

        if (!$despensa) {
            return response()->json(['error' => 'Unauthorized pantry'], 403);
        }

        $ingrediente = Ingrediente::where('nombre', $ingredientName)->first();

        if ($ingrediente) {
            DB::table('despensa_ingrediente')
                ->where('despensa_id', $despensa->id)
                ->where('ingrediente_id', $ingrediente->id)
                ->delete();
        }

        return response()->json(['message' => 'Ingredient removed successfully']);
    }

    public function getIngredientes($id)
    {
        $user = auth()->user();

        $despensa = Despensa::where('id', $id)
            ->where('user_id', $user->id)
            ->firstOrFail();

        $ingredientes = $despensa->ingredientes()->select('id','nombre', 'imagen')->get();

        return response()->json($ingredientes);
    }

    public function updateTema(Request $request, $id)
{
    $request->validate([
        'tema' => 'required|string|max:50',
    ]);

    $user = $request->user();
    $despensa = $user->despensas()->findOrFail($id);
    $despensa->apariencia = $request->input('tema');
    $despensa->save();

    return response()->json(['message' => 'Tema actualizado correctamente']);
}

public function filtrarRecetas(Request $request)
{
    $ingredientes = $request->input('ingredientes', []);
    $estaciones = $request->input('estaciones', []);
    $restricciones = $request->input('food_restrictions', []);

    $ID_VEGANO = 2;
    $esVegano = false;


    if (($key = array_search($ID_VEGANO, $restricciones)) !== false) {
        $esVegano = true;
        unset($restricciones[$key]); // quitar "vegano" del array 
    }

    $recetas = Receta::with(['ingredientes', 'foodRestrictions'])
        ->withCount([
            'ingredientes as match_count' => function ($query) use ($ingredientes) {
                $query->whereIn('ingredientes.id', $ingredientes);
            },
            'ingredientes as total_ingredientes'
        ]);

    if (!empty($ingredientes)) {
        $recetas = $recetas
            ->whereHas('ingredientes', function ($query) use ($ingredientes) {
                $query->whereIn('ingredientes.id', $ingredientes);
            })
            ->having('match_count', '=', count($ingredientes));
    }

    if (!empty($estaciones)) {
        $recetas->whereIn('estacion_id', $estaciones);
    }

    
    if (!empty($restricciones)) {
        $recetas->whereDoesntHave('foodRestrictions', function ($query) use ($restricciones) {
            $query->whereIn('id', $restricciones);
        });
    }


    if ($esVegano) {
        $recetas->whereHas('foodRestrictions', function ($query) use ($ID_VEGANO) {
            $query->where('id', $ID_VEGANO);
        });
    }

    return $recetas
        ->orderByRaw('(total_ingredientes - match_count) ASC')
        ->get();
}


}
