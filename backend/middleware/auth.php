<?php
/**
 * Authentication Middleware
 * Purple Engineering - Pressure Drop Calculator
 */

require_once __DIR__ . '/../config/jwt.php';

function requireAuth($requiredRole = null) {
    // Set headers for JSON response
    header('Content-Type: application/json');
    
    // Get JWT token from header
    $token = getJWTFromHeader();
    
    if (!$token) {
        http_response_code(401);
        echo json_encode([
            'success' => false,
            'message' => 'Authorization token required'
        ]);
        exit();
    }
    
    // Verify JWT token
    $userData = verifyJWT($token);
    
    if (!$userData) {
        http_response_code(401);
        echo json_encode([
            'success' => false,
            'message' => 'Invalid or expired token'
        ]);
        exit();
    }
    
    // Check role if required
    if ($requiredRole && $userData['role'] !== $requiredRole) {
        http_response_code(403);
        echo json_encode([
            'success' => false,
            'message' => 'Insufficient permissions'
        ]);
        exit();
    }
    
    return $userData;
}
