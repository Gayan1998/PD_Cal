<?php
/**
 * Validate Token API Endpoint
 * Purple Engineering - Pressure Drop Calculator
 */

include_once __DIR__ . '/../../config/cors.php';
include_once __DIR__ . '/../../config/jwt.php';
include_once __DIR__ . '/../../middleware/auth.php';

try {
    // Validate token
    $userData = requireAuth();

    http_response_code(200);
    echo json_encode([
        "success" => true,
        "message" => "Token is valid",
        "user" => [
            "id" => $userData['user_id'],
            "username" => $userData['username'],
            "role" => $userData['role']
        ]
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "An error occurred during token validation",
        "error" => $e->getMessage()
    ]);
}
