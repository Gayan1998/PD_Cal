<?php
/**
 * CORS Test Endpoint
 * Purple Engineering - Pressure Drop Calculator
 */

include_once '../config/cors.php';

echo json_encode([
    'success' => true,
    'message' => 'CORS is working correctly!',
    'timestamp' => date('Y-m-d H:i:s'),
    'headers_sent' => headers_list()
]);
