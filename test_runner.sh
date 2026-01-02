#!/bin/bash

cd /var/www/html
echo "=== Running test ==="
php artisan test tests/Feature/Api/AnamnesisQuestionScopeControllerTest.php::test_store_creates_anamnesis_question_scope --no-coverage 2>&1
echo "=== Test completed ==="
