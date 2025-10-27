<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use App\Models\Comentario;
use App\Models\User;

class AdminComentarioController extends Controller
{

    public function comentariosReportados()
    {
        try {
            $comentarios = Comentario::whereHas('reportes')
                ->with([
                    'user:id,nick,avatar',
                    'reportes:id,nick'
                ])
                ->paginate(5); // o el número mágico que prefieras

            // Mapea razones
            $comentarios->getCollection()->transform(function ($comentario) {
                $comentario->razones = $comentario->reportes->map(function ($user) {
                    return [
                        'user_id' => $user->id,
                        'nick' => $user->nick,
                        'razon' => $user->pivot->razon ?? 'Sin razón registrada',
                    ];
                });
                return $comentario;
            });

            return response()->json($comentarios, 200);
        } catch (\Exception $e) {
            return response()->json([
                'mensaje' => 'Algo mágico ha salido mal al cargar los comentarios reportados',
                'error' => $e->getMessage(),
                'linea' => $e->getLine(),
                'archivo' => $e->getFile()
            ], 500);
        }
    }


    public function finalizar($id)
    {
        DB::table('comentario_user')
            ->where('comentario_id', $id)
            ->where('revisado', 0)
            ->update(['revisado' => 1]);

        return response()->json(['message' => 'Comentario marcado como revisado'], 200);
    }

    public function inhabilitar($id)
    {
        try {
            $comentario = Comentario::findOrFail($id);
            $comentario->habilitado = 0;
            $comentario->save();

            return response()->json(['message' => 'Comentario inhabilitado por el Consejo de las Pixies.'], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Algo mágico ha salido mal al inhabilitar el comentario',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function banearUsuario($id)
    {
        try {
            $user = User::findOrFail($id);
            $user->ban = 1;
            $user->save();

            return response()->json(['mensaje' => 'Usuario baneado exitosamente 🧙‍♂️'], 200);
        } catch (\Exception $e) {
            return response()->json([
                'mensaje' => 'No se pudo banear al usuario',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
