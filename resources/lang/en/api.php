<?php

return [
    // General messages
    'success' => 'Operation completed successfully',
    'error' => 'An error occurred while processing your request',
    'error_occurred' => 'An error occurred while processing your request',
    'not_implemented' => 'Feature not implemented',
    'maintenance' => 'System under maintenance',
    'service_unavailable' => 'Service temporarily unavailable',

    // Authentication
    'invalid_credentials' => 'Invalid credentials',
    'login_success' => 'Successfully logged in',
    'logout_success' => 'Successfully logged out',
    'unauthenticated' => 'Unauthenticated',
    'unauthorized' => 'Unauthorized',
    'forbidden' => 'Forbidden',
    'token_expired' => 'Token has expired',
    'token_invalid' => 'Invalid token',
    'token_blacklisted' => 'Token blacklisted',
    'token_not_provided' => 'Token not provided',
    'too_many_attempts' => 'Too many login attempts. Please try again in :seconds seconds.',

    // Resources
    'not_found' => 'Resource not found',
    'method_not_allowed' => 'Method not allowed for this resource',
    'not_acceptable' => 'Not acceptable',
    'unsupported_media_type' => 'Unsupported media type',
    'validation_error' => 'Validation error',
    'server_error' => 'Internal server error',
    'too_many_requests' => 'Too many requests. Please try again later.',

    // CRUD Operations
    'created' => 'Record created successfully',
    'updated' => 'Record updated successfully',
    'deleted' => 'Record deleted successfully',
    'not_found_model' => 'Record not found',

    // Validations
    'required' => 'The :attribute field is required',
    'email' => 'The :attribute must be a valid email address',
    'unique' => 'The :attribute has already been taken',
    'min' => [
        'string' => 'The :attribute must be at least :min characters',
    ],
    'max' => [
        'string' => 'The :attribute may not be greater than :max characters',
    ],

    // Attributes
    'attributes' => [
        'email' => 'email',
        'password' => 'password',
        'name' => 'name',
        'description' => 'description',
    ],

    // Changelog
    'changelog' => [
        'file_not_found' => 'Changelog file not found',
        'invalid_json' => 'Invalid changelog file',
        'error_loading' => 'Error loading changelog',
        'error_marking_viewed' => 'Error marking version as viewed',
        'error_incrementing_count' => 'Error incrementing open count',
        'error_updating_status' => 'Error updating version status',
        'error_loading_version_data' => 'Error loading version data',
        'marked_as_viewed' => 'Version marked as viewed',
        'marked_multiple_as_viewed' => 'Versions marked as viewed',
        'version' => 'version',
        'versions' => 'versions',
        'error_marking_viewed' => 'Error marking version as viewed',
        'marked_as_viewed' => 'Version marked as viewed',
        'marked_multiple_as_viewed' => 'Versions marked as viewed',
        'version' => 'version',
        'versions' => 'versions',
    ],
];
