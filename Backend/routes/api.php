<?php

use App\Http\Controllers\api\EstacionController;
use App\Http\Controllers\api\FavoriteController;
use App\Http\Controllers\api\IAController;
use App\Http\Controllers\api\IngredienteController;
use App\Http\Controllers\api\PantryController;
use App\Http\Controllers\api\RecetaController;
use App\Http\Controllers\api\UserController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\api\ComentarioController;
use App\Http\Controllers\api\AdminComentarioController;
use App\Http\Controllers\api\AdminUserController;
use Illuminate\Http\Request;
use App\Http\Middleware\IsAdmin;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');



Route::get('/recetas/favoritas', [RecetaController::class, 'recetasMasFavoritas']);
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::get('/recetas/receta-del-dia', [RecetaController::class, 'obtenerRecetaDelDia']);
Route::get('/recetas/temporada', [RecetaController::class, 'recetasTemporada']);
Route::get('/recetas', [RecetaController::class, 'index']);
Route::get('/recetas/{id}', [RecetaController::class, 'show']);
Route::get('/alergenos', [UserController::class, 'getAllergenos']);

Route::get('/estaciones', [EstacionController::class, 'index']);

//buscar ingredientes del back
Route::get('/ingredients', [IngredienteController::class, 'buscar']);

//sugerencias ia 
Route::post('/ia-sugerencias', [IAController::class, 'sugerencias']);

Route::get('receta/{id}/comentarios', [ComentarioController::class, 'index']);



Route::middleware('auth:sanctum')->group(function () {
    Route::post('/favoritos', [FavoriteController::class, 'store']);
    Route::delete('/favoritos/{receta_id}', [FavoriteController::class, 'destroy']);
    Route::get('/favoritos/check', [FavoriteController::class, 'check']);
    // Obtener los alérgenos del usuario actual
    Route::get('/usuario/alergenos', [UserController::class, 'getUserAllergenos']);

    // Añadir un alérgeno
    Route::post('/usuario/alergenos', [UserController::class, 'addAlergeno']);

    // Quitar un alérgeno
    Route::delete('/usuario/alergenos', [UserController::class, 'removeAlergeno']);

    Route::post('/usuario/despensas', [PantryController::class, 'store']);

    Route::get('/usuario/despensas', [PantryController::class, 'index']);
    Route::delete('/usuario/despensas/{id}', [PantryController::class, 'destroy']);


    //añadir ingredientes a la despensa. 
    Route::post('/addIngrediente', [PantryController::class, 'addIngrediente']);

    //eliminar ingrediente 
    Route::delete('/removeIngrediente', [PantryController::class, 'removeIngrediente']);
    //Ver ingredientes de despensa
    Route::get('/despensas/{id}/ingredientes', [PantryController::class, 'getIngredientes']);

    Route::put('/perfil', [UserController::class, 'update']);
    Route::get('/check-nick', [UserController::class, 'checkNick']);

    //Ver fav
    Route::get('/favoritos', [FavoriteController::class, 'index']);
    //cambiar tema de despensa
    Route::patch('/usuario/despensas/{id}/tema', [PantryController::class, 'updateTema']);

    Route::get('/recetas-filtradas', [PantryController::class, 'filtrarRecetas']);

    //COMENTARIOS
    Route::post('/receta/{id}/comentarios', [ComentarioController::class, 'store']);
    Route::post('/comentarios/{id}/reportar', [ComentarioController::class, 'reportar']);

});



//ADMINISTRADOR
Route::middleware(['auth:sanctum', IsAdmin::class])->group(function () {
    Route::post('/admin/recetas', [RecetaController::class, 'store']);
    Route::get('/admin/comentarios-reportados', [AdminComentarioController::class, 'comentariosReportados']);
    Route::post('/admin/comentarios-finalizar/{id}', [AdminComentarioController::class, 'finalizar']);
    Route::post('/admin/comentarios-inhabilitar/{id}', [AdminComentarioController::class, 'inhabilitar']);
    Route::post('/admin/usuarios/{id}/banear', [AdminComentarioController::class, 'banearUsuario']);
    Route::get('/admin/usuarios', [AdminUserController::class, 'index']);
    Route::post('/admin/usuarios/{id}/banear', [AdminUserController::class, 'banear']);
    Route::post('/admin/usuarios/{id}/desbanear', [AdminUserController::class, 'desbanear']);
    Route::put('admin/recetas/{id}', [RecetaController::class, 'update']); 
    Route::delete('admin/recetas/{id}', [RecetaController::class, 'destroy']); 
});
