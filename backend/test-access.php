<?php
/**
 * Simple test file to check if backend folder is accessible
 */
error_reporting(E_ALL);
ini_set('display_errors', 1);

echo json_encode([
    'success' => true,
    'message' => 'Backend folder is accessible!',
    'timestamp' => time(),
    'php_version' => phpversion(),
    'file' => __FILE__
]);
