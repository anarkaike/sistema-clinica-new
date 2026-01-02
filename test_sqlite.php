<?php
try {
    $pdo = new PDO('sqlite::memory:');
    echo "PDO sqlite OK\n";
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
