<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\Receta;
use App\Models\Ingrediente;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use App\Models\RecetaDelDia;
use App\Models\RecetaSugerida;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\Rule;

class RecetaController extends Controller
{
    public function recetasMasFavoritas()
    {
        $recetas = DB::table('recetas as r')
            ->join('favoritos as f', 'r.id', '=', 'f.receta_id')
            ->select('r.id', 'r.nombre', 'r.descripcion', 'r.imagen', DB::raw('COUNT(f.user_id) as total_favoritos'))
            ->groupBy('r.id', 'r.nombre', 'r.descripcion', 'r.imagen')
            ->orderByDesc('total_favoritos')
            ->limit(3)
            ->get();

        return response()->json($recetas);
    }


    public function obtenerRecetaDelDia()
    {
        $hoy = Carbon::now()->toDateString();

        $registro = RecetaDelDia::with('receta')->where('fecha', $hoy)->first();

        if (!$registro) {
            $recetaRandom = Receta::inRandomOrder()->first();

            $registro = RecetaDelDia::create([
                'fecha' => $hoy,
                'receta_id' => $recetaRandom->id,
            ]);
        }

        return response()->json($registro->receta);
    }


    public function recetasTemporada()
    {
        $estacionNombre = $this->getEstacionActual();
        $hoy = Carbon::now()->toDateString();

        // Buscar el id de la estación según el nombre
        $estacion = \App\Models\Estacion::where('nombre', $estacionNombre)->first();

        if (!$estacion) {
            return response()->json(['error' => 'Estación no encontrada'], 404);
        }

        $sugeridas = RecetaSugerida::with('receta')
            ->where('fecha', $hoy)
            ->where('estacion_id', $estacion->id)
            ->get();

        if ($sugeridas->count() < 3) {
            $idsYaUsados = $sugeridas->pluck('receta_id');

            $nuevas = \App\Models\Receta::where('estacion_id', $estacion->id)
                ->whereNotIn('id', $idsYaUsados)
                ->inRandomOrder()
                ->take(3 - $sugeridas->count())
                ->get();

            foreach ($nuevas as $receta) {
                RecetaSugerida::create([
                    'fecha' => $hoy,
                    'receta_id' => $receta->id,
                    'estacion_id' => $estacion->id,
                ]);
            }

            // Volvemos a consultar todo
            $sugeridas = RecetaSugerida::with('receta')
                ->where('fecha', $hoy)
                ->where('estacion_id', $estacion->id)
                ->get();
        }

        return response()->json($sugeridas->pluck('receta'));
    }

    private function getEstacionActual()
    {
        $hoy = now();

        $primavera = now()->setMonth(3)->setDay(20);
        $verano    = now()->setMonth(6)->setDay(21);
        $otoño     = now()->setMonth(9)->setDay(23);
        $invierno  = now()->setMonth(12)->setDay(21);

        return match (true) {
            $hoy->lt($primavera) => 'invierno',
            $hoy->lt($verano)    => 'primavera',
            $hoy->lt($otoño)     => 'verano',
            $hoy->lt($invierno)  => 'otoño',
            default              => 'invierno',
        };
    }


    public function index(Request $request)
    {
        $query = Receta::with('foodRestrictions');;

        // Filtro por nombre si viene en la URL
        if ($request->has('search')) {
            $search = $request->input('search');
            $query->where('nombre', 'like', "%$search%");
        }

        // Ordenar por nombre (alfabético)
        $query->orderBy('nombre');

        // Paginación (por defecto 6 por página)
        $perPage = $request->input('limit', 6);
        $recetas = $query->paginate($perPage);

        return response()->json($recetas);
    }

    public function show($id)
    {

        $receta = Receta::with(['estacion', 'ingredientes' => function ($q) {
            $q->withPivot('cantidad', 'medida');
        }])->findOrFail($id);

        return response()->json([
            'id'          => $receta->id,
            'nombre'      => $receta->nombre,
            'descripcion' => $receta->descripcion,
            'preparacion' => $receta->preparacion,
            'porciones'   => $receta->porciones,
            'dificultad'  => $receta->dificultad,
            'imagen'      => $receta->imagen,
            'estacion'    => $receta->estacion_id,
            //  ingredientes
            'ingredientes' => $receta->ingredientes->map(function ($ing) {
                return [
                    'nombre'   => $ing->nombre,
                    'cantidad' => $ing->pivot->cantidad,
                    'medida'   => $ing->pivot->medida,
                ];
            }),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'nombre' => 'required|string|max:50|unique:recetas,nombre|regex:/^[\pL\s\-]+$/u',
            'descripcion' => 'required|string|regex:/^[\pL\s\-.,;:()!¡¿?"\'\n\r]+$/u',
            'preparacion' => 'required',
            'string',
            'regex:/^[\pL\s\d\-.,;:()!¡¿?"\'\n\r🌿🌟🧚‍♀️🍽️🍄🍰🪄✨💫🌸🌙💖❤️…–—]+$/u',
            'dificultad' => 'required|integer|min:1|max:5',
            'porciones' => 'required|integer|min:1|max:15',
            'estacion_id' => 'required|exists:estaciones,id',
            'imagen' => 'nullable',
            'ingredientes' => 'required|array|min:1|max:30',
            'ingredientes.*.nombre' => 'required|string|max:50| regex:/^[\pL\s\-]+$/u',
            'ingredientes.*.cantidad' => 'required|string',
            'ingredientes.*.medida' => 'required|string|regex:/^[\pL\s\-]+$/u',
            'ingredientes.*.imagen' => 'nullable',
        ]);

        $slug = Str::slug($request->nombre);
        $recetaImagen = 'receta.png'; // imagen por defecto

        if ($request->hasFile('imagen')) {
            $file = $request->file('imagen');
            $ext = $file->getClientOriginalExtension();
            $recetaImagen = $slug . "." . $ext;

            try {
                $file->storeAs('recetas', $recetaImagen, 'pixie');
            } catch (\Throwable $th) {
                Log::info("error al guardar imagen de receta: " . $th->getMessage());
            }
        }

        try {
            DB::beginTransaction();

            $receta = Receta::create([
                'nombre' => $request->nombre,
                'descripcion' => $request->descripcion,
                'preparacion' => $request->preparacion,
                'dificultad' => $request->dificultad,
                'porciones' => $request->porciones,
                'estacion_id' => $request->estacion_id,
                'imagen' => $recetaImagen,
            ]);

            foreach ($request->ingredientes as $ing) {
                $ingSlug = Str::slug($ing['nombre']);
                $ingredienteImagen = 'ingrediente.png';

                if (isset($ing['imagen']) && $ing['imagen'] instanceof \Illuminate\Http\UploadedFile) {
                    $ext = $ing['imagen']->getClientOriginalExtension();
                    $ingredienteImagen = $ingSlug . "." . $ext;

                    try {
                        $ing['imagen']->storeAs('ingredientes', $ingredienteImagen, 'pixie');
                    } catch (\Throwable $th) {
                        Log::info("error al guardar imagen de ingrediente: " . $th->getMessage());
                    }
                }

                $ingrediente = Ingrediente::firstOrCreate(
                    ['nombre' => $ing['nombre']],
                    ['imagen' => $ingredienteImagen]
                );

                $receta->ingredientes()->attach($ingrediente->id, [
                    'cantidad' => $ing['cantidad'],
                    'medida' => $ing['medida'],
                ]);
            }

            DB::commit();
            return response()->json(['message' => 'Receta creada exitosamente'], 201);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['error' => 'Hubo un error al crear la receta'], 500);
        }
    }

    public function destroy($id)
    {
        $receta = Receta::findOrFail($id);
        $receta->delete();

        return response()->json(['mensaje' => 'Receta eliminada con éxito'], 200);
    }


    public function update(Request $request, $id)
    {
        $receta = Receta::findOrFail($id);

        $request->validate([
            'nombre' => [
                'required',
                'string',
                'max:50',
                Rule::unique('recetas', 'nombre')->ignore($receta->id),
                'regex:/^[\pL\s\-]+$/u',
            ],
            'descripcion' => 'required|string|regex:/^[\pL\s\-.,;:()!¡¿?"\'\n\r]+$/u',
            'preparacion' => 'required',
            'string',
            'regex:/^[\pL\s\d\-.,;:()!¡¿?"\'\n\r🌿🌟🧚‍♀️🍽️🍄🍰🪄✨💫🌸🌙💖❤️…]+$/u',
            'dificultad' => 'required|integer|min:1|max:5',
            'porciones' => 'required|integer|min:1',
            'estacion_id' => 'required|exists:estaciones,id',
            'imagen' => 'nullable',
            'ingredientes' => 'required|array|min:1|max:30',
            'ingredientes.*.nombre' => 'required|string|max:50|regex:/^[\pL\s\-]+$/u',
            'ingredientes.*.cantidad' => 'required|string',
            'ingredientes.*.medida' => 'required|string|regex:/^[\pL\s\-]+$/u',
            'ingredientes.*.imagen' => 'nullable',
        ]);

        $slug = Str::slug($request->nombre);
        $recetaImagen = $receta->imagen ?? 'receta.png'; // mantenemos si no se cambia

        if ($request->hasFile('imagen')) {
            $file = $request->file('imagen');
            $ext = $file->getClientOriginalExtension();
            $recetaImagen = $slug . "." . $ext;

            try {
                $file->storeAs('recetas', $recetaImagen, 'pixie');
            } catch (\Throwable $th) {
                Log::info("error al guardar imagen de receta (update): " . $th->getMessage());
            }
        }

        try {
            DB::beginTransaction();

            $receta->update([
                'nombre' => $request->nombre,
                'descripcion' => $request->descripcion,
                'preparacion' => $request->preparacion,
                'dificultad' => $request->dificultad,
                'porciones' => $request->porciones,
                'estacion_id' => $request->estacion_id,
                'imagen' => $recetaImagen,
            ]);

            // Actualizamos ingredientes: borramos todos y volvemos a insertar
            $receta->ingredientes()->detach();
            foreach ($request->ingredientes as $ing) {
                $ingSlug = Str::slug($ing['nombre']);
                $ingredienteImagen = 'ingrediente.png';

                if (array_key_exists('imagen', $ing) && $ing['imagen'] instanceof \Illuminate\Http\UploadedFile) {
                    $ext = $ing['imagen']->getClientOriginalExtension();
                    $ingredienteImagen = $ingSlug . "." . $ext;

                    try {
                        $ing['imagen']->storeAs('ingredientes', $ingredienteImagen, 'pixie');
                    } catch (\Throwable $th) {
                        Log::info("error al guardar imagen de ingrediente (update): " . $th->getMessage());
                    }
                }

                $ingrediente = Ingrediente::firstOrNew(['nombre' => $ing['nombre']]);

                if (!$ingrediente->exists || (array_key_exists('imagen', $ing) && $ing['imagen'])) {
                    $ingrediente->imagen = $ingredienteImagen;
                }

                $ingrediente->save();

                $receta->ingredientes()->attach($ingrediente->id, [
                    'cantidad' => $ing['cantidad'],
                    'medida' => $ing['medida'],
                ]);
            }


            DB::commit();
            return response()->json(['message' => 'Receta actualizada con éxito'], 200);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'error' => 'Hubo un error al actualizar la receta',
                'exception' => $e->getMessage()
            ], 500);
        }
    }
}
