<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class IAController extends Controller
{
    public function sugerencias(Request $request)
    {
        $pantry = $request->input('pantry', []);
        $receta = $request->input('receta', []);

        $prompt = $this->construirPrompt($receta, $pantry);

        $response = Http::withHeaders([
            'Authorization' => 'Bearer ' . config('services.openai.key'),
        ])->post('https://api.openai.com/v1/chat/completions', [
            'model' => 'gpt-3.5-turbo',
            'messages' => [
                ['role' => 'system', 'content' => 'Eres una pixie mágica que da sugerencias útiles y adorables para sustituir ingredientes.'],
                ['role' => 'user', 'content' => $prompt],
            ],
            'temperature' => 0.7,
        ]);

        if (!$response->successful()) {
            return response()->json([
                'error' => 'Error de la API',
                'status' => $response->status(),
                'body' => $response->body(),
            ]);
        }

        $sugerencia = $response->json('choices.0.message.content') ?? 'Las pixies están ocupadas... intenta más tarde.';

        return response()->json([
            'sugerencia' => $sugerencia,
        ]);
    }

    private function construirPrompt($receta, $pantry)
    {
        $ingredientes = implode(', ', $receta['ingredientes']);
        $usuarioTiene = implode(', ', $pantry);

        return <<<PROMPT
Tengo esta receta llamada "{$receta['nombre']}" que necesita estos ingredientes: {$ingredientes}.

Pero en mi despensa solo tengo: {$usuarioTiene}.

¿Puedes decirme qué me falta y sugerir sustituciones mágicas si es posible? Usa un tono adorable, breve y claro. Como si fueras una Pixie chibi ayudando en la cocina.
PROMPT;
    }
}
