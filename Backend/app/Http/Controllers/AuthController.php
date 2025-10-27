<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;


class AuthController extends Controller
{
    public function register(Request $request)
    {
        $request->validate([
            'nombre' => 'required|string|max:255',
            'apellido' => 'required|string|max:255',
            'nick' => 'required|string|max:50|unique:users,nick',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:6',
        ],
        [
            'nick.required' => 'Every Pixie needs a name! ✨',
            'nick.unique' => 'That nick is already taken by another Pixie! Choose another charming name ✨',
            
            'nombre.required' => 'Please share your magical first name 🧚',
            'apellido.required' => 'Last name, pretty please 🪄',
        
            'email.required' => 'Even Pixies need an email to get in 📨',
            'email.email' => 'Hmm… that doesn’t look like a proper magical email 💌',
            'email.unique' => 'This email is already linked to another Pixie account! ✨',
        
            'password.required' => 'You need a secret password to protect your recipes 🔐',
            'password.min' => 'Too short! Use at least 6 enchanted characters ✨',
            'password.confirmed' => 'Passwords do not match! Try again, brave one 🧙‍♂️'
        ]);

        User::create([
            'nombre' => $request->nombre,
            'apellido' => $request->apellido,
            'nick' => $request->nick,
            'email' => $request->email,
            'password' => bcrypt($request->password),
            'avatar' => "pixie1",
            'ban' => 0
        ]);

        return response()->json(['message' => 'Registro exitoso, ahora puedes iniciar sesión'], 201);
    }

    public function login(Request $request)
{
    $request->validate([
        'email' => 'required|email',
        'password' => 'required'
    ]);

    if (!Auth::attempt($request->only('email', 'password'))) {
        return response()->json([
            'message' => '🔐 That key doesn’t open any doors in this realm...'
        ], 401);
    }

    $user = Auth::user();

            if ($user->ban == 1) {
        return response()->json([
            'message' => 'The Pixie Council has banned your access to this enchanted realm. Contact us in the about section if you believe this is a mistake.'
        ], 403);
    }


    $token = $user->createToken('pixie_token')->plainTextToken;

    return response()->json([
        'message' => 'Login exitoso.',
        'token' => $token,
            'user' => [
        'id' => $user->id,
        'email' => $user->email,
        'nick' => $user->nick,
        'nombre' => $user->nombre,
        'apellido' => $user->apellido,
        'avatar' => $user->avatar,
        'isAdmin' => $user->is_admin, 
        'ban' => $user->ban,
    ],
    ]);
}

}
