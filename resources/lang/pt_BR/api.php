<?php

return [
    // Mensagens gerais
    'success' => 'Operação realizada com sucesso',
    'error' => 'Ocorreu um erro ao processar sua solicitação',
    'error_occurred' => 'Ocorreu um erro ao processar sua solicitação',
    'not_implemented' => 'Funcionalidade não implementada',
    'maintenance' => 'Sistema em manutenção',
    'service_unavailable' => 'Serviço temporariamente indisponível',
    
    // Autenticação
    'invalid_credentials' => 'Credenciais inválidas',
    'login_success' => 'Login realizado com sucesso',
    'logout_success' => 'Logout realizado com sucesso',
    'unauthenticated' => 'Não autenticado',
    'unauthorized' => 'Não autorizado',
    'forbidden' => 'Acesso negado',
    'token_expired' => 'Token expirado',
    'token_invalid' => 'Token inválido',
    'token_blacklisted' => 'Token na lista negra',
    'token_not_provided' => 'Token não fornecido',
    'too_many_attempts' => 'Muitas tentativas de login. Tente novamente em :seconds segundos.',
    
    // Recursos
    'not_found' => 'Recurso não encontrado',
    'method_not_allowed' => 'Método não permitido para este recurso',
    'not_acceptable' => 'Tipo de conteúdo não aceitável',
    'unsupported_media_type' => 'Tipo de mídia não suportado',
    'validation_error' => 'Erro de validação',
    'server_error' => 'Erro interno do servidor',
    'too_many_requests' => 'Muitas requisições. Tente novamente mais tarde.',
    
    // Operações CRUD
    'created' => 'Registro criado com sucesso',
    'updated' => 'Registro atualizado com sucesso',
    'deleted' => 'Registro excluído com sucesso',
    'not_found_model' => 'Registro não encontrado',
    
    // Validações
    'required' => 'O campo :attribute é obrigatório',
    'email' => 'O campo :attribute deve ser um e-mail válido',
    'unique' => 'O valor informado para :attribute já está em uso',
    'min' => [
        'string' => 'O campo :attribute deve ter no mínimo :min caracteres',
    ],
    'max' => [
        'string' => 'O campo :attribute não pode ter mais que :max caracteres',
    ],
    
    // Atributos
    'attributes' => [
        'email' => 'e-mail',
        'password' => 'senha',
        'name' => 'nome',
        'description' => 'descrição',
    ],
];
