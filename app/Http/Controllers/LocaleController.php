<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Session;

class LocaleController extends Controller
{
    /**
     * Altera o idioma da aplicação
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function setLocale(Request $request)
    {
        $request->validate([
            'locale' => 'required|in:pt-BR,en-US,es-ES,ja-JP,zh-CN,fr-FR,it-IT,de-DE',
        ]);

        $locale = $request->input('locale');
        
        // Define o locale na sessão
        Session::put('locale', $locale);
        
        // Define o locale atual da aplicação
        App::setLocale($locale);
        
        // Se o usuário estiver autenticado, podemos salvar a preferência
        if ($user = $request->user()) {
            $user->preferred_locale = $locale;
            $user->save();
        }
        
        return response()->json([
            'success' => true,
            'message' => 'Idioma alterado com sucesso',
            'locale' => $locale
        ]);
    }
}
