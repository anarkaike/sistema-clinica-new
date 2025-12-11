<?php

return [
    // Mensajes generales
    'success' => 'Operación realizada con éxito',
    'error' => 'Ocurrió un error al procesar su solicitud',
    'error_occurred' => 'Ocurrió un error al procesar su solicitud',
    'not_implemented' => 'Funcionalidad no implementada',
    'maintenance' => 'Sistema en mantenimiento',
    'service_unavailable' => 'Servicio temporalmente no disponible',
    
    // Autenticación
    'invalid_credentials' => 'Credenciales inválidas',
    'login_success' => 'Inicio de sesión exitoso',
    'logout_success' => 'Cierre de sesión exitoso',
    'unauthenticated' => 'No autenticado',
    'unauthorized' => 'No autorizado',
    'forbidden' => 'Acceso denegado',
    'token_expired' => 'Token expirado',
    'token_invalid' => 'Token inválido',
    'token_blacklisted' => 'Token en lista negra',
    'token_not_provided' => 'Token no proporcionado',
    'too_many_attempts' => 'Demasiados intentos de inicio de sesión. Inténtelo de nuevo en :seconds segundos.',
    
    // Recursos
    'not_found' => 'Recurso no encontrado',
    'method_not_allowed' => 'Método no permitido para este recurso',
    'not_acceptable' => 'Tipo de contenido no aceptable',
    'unsupported_media_type' => 'Tipo de medio no soportado',
    'validation_error' => 'Error de validación',
    'server_error' => 'Error interno del servidor',
    'too_many_requests' => 'Demasiadas peticiones. Por favor, inténtelo de nuevo más tarde.',
    
    // Operaciones CRUD
    'created' => 'Registro creado con éxito',
    'updated' => 'Registro actualizado con éxito',
    'deleted' => 'Registro eliminado con éxito',
    'not_found_model' => 'Registro no encontrado',
    
    // Validaciones
    'required' => 'El campo :attribute es obligatorio',
    'email' => 'El campo :attribute debe ser un correo electrónico válido',
    'unique' => 'El valor proporcionado para :attribute ya está en uso',
    'min' => [
        'string' => 'El campo :attribute debe tener al menos :min caracteres',
    ],
    'max' => [
        'string' => 'El campo :attribute no puede tener más de :max caracteres',
    ],
    
    // Atributos
    'attributes' => [
        'email' => 'correo electrónico',
        'password' => 'contraseña',
        'name' => 'nombre',
        'description' => 'descripción',
    ],
];
