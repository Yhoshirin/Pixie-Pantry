<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\Receta;
use App\Models\Comentario;
use Illuminate\Http\Request;

class ComentarioController extends Controller
{
    
    public function index($id, Request $request)
    {
        try {
            $receta = Receta::findOrFail($id);
            $user = $request->user();

            $comentarios = $receta->comentarios()
                ->with(['user:id,nick,avatar,is_admin'])
                ->orderBy('fecha', 'asc')
                ->get();

            $comentarios->transform(function ($comentario) use ($user) {
                $comentario->yaReportadoPorMi = $user
                    ? $comentario->reportes()->where('user_id', $user->id)->exists()
                    : false;
                return $comentario;
            });

            return response()->json($comentarios, 200);

        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'mensaje' => '¡Oh no! Las pixies no encuentran la receta solicitada 🧚‍♀️🍳',
                'error' => $e->getMessage()
            ], 404);
        } catch (\Exception $e) {
            return response()->json([
                'mensaje' => 'Algo mágico ha salido mal al cargar los comentarios ✨',
                'error' => $e->getMessage()
            ], 500);
        }
    }



    public function store(Request $request, $id)
{
    $request->validate([
        'texto' => 'required|string|max:1000',
    ]);

    $user = $request->user();

    $comentario = Comentario::create([
        'texto' => $request->texto,
        'receta_id' => $id,
        'user_id' => $user->id,
    ]);

    $comentario->load('user');
    $comentario->refresh();

      return response()->json($comentario, 201);
}

public function reportar($id, Request $request)
{
        $request->validate([
        'razon' => 'required|string|max:1000',
    ]);

    $comentario = Comentario::findOrFail($id);
    $user = $request->user();

    
    if ($comentario->reportes()->where('user_id', $user->id)->exists()) {
        return response()->json(['mensaje' => 'The Pixie Council already received your report. Thank you for keeping the realm safe and sparkly!'], 400);
    }

    
    $comentario->reportes()->attach($user->id, [
    'razon' => $request->razon,
    ]);


    return response()->json(['mensaje' => 'The comment has been reported to the Fairy Council. They will review it with wisdom'], 200);
}



}
