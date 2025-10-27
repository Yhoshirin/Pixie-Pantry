<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;

class AdminUserController extends Controller
{
        public function index(Request $request)
    {

        $query = User::where('is_admin', false)
        ->select('id', 'nick', 'email', 'avatar', 'ban');

        if ($request->has('search')) {
            $search = $request->search;
            $query->where('nick', 'like', "%$search%");
        }

        return $query->paginate(10);
    }

    public function banear($id)
    {
        $user = User::findOrFail($id);
        $user->ban = 1;
        $user->save();

        return response()->json(['message' => 'Usuario baneado correctamente']);
    }

    public function desbanear($id)
    {
        $user = User::findOrFail($id);
        $user->ban = 0;
        $user->save();

        return response()->json(['message' => 'Usuario desbaneado correctamente']);
    }
}



