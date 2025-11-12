<?php
/**
 * JWT Configuration
 * Purple Engineering - Pressure Drop Calculator
 */

// JWT Secret Key - override with environment variable in production
if (!defined('JWT_SECRET_KEY')) {
    $jwtSecret = getenv('JWT_SECRET_KEY') ?: 'change_this_secret_in_production';
    define('JWT_SECRET_KEY', $jwtSecret);
}

// JWT Expiry Time (24 hours in seconds) - override with environment variable JWT_EXPIRY
if (!defined('JWT_EXPIRY')) {
    $expiry = getenv('JWT_EXPIRY');
    $expiry = $expiry !== false ? (int) $expiry : 86400;
    define('JWT_EXPIRY', $expiry > 0 ? $expiry : 86400);
}

// JWT Algorithm
define('JWT_ALGORITHM', 'HS256');

/**
 * Base64 URL Encode
 */
function base64UrlEncode($data) {
    return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}

/**
 * Base64 URL Decode
 */
function base64UrlDecode($data) {
    return base64_decode(strtr($data, '-_', '+/'));
}

/**
 * Generate JWT Token
 */
function generateJWT($userId, $username, $role) {
    $header = json_encode(['typ' => 'JWT', 'alg' => JWT_ALGORITHM]);
    $payload = json_encode([
        'user_id' => $userId,
        'username' => $username,
        'role' => $role,
        'iat' => time(),
        'exp' => time() + JWT_EXPIRY
    ]);

    $base64UrlHeader = base64UrlEncode($header);
    $base64UrlPayload = base64UrlEncode($payload);

    $signature = hash_hmac('sha256', $base64UrlHeader . "." . $base64UrlPayload, JWT_SECRET_KEY, true);
    $base64UrlSignature = base64UrlEncode($signature);

    return $base64UrlHeader . "." . $base64UrlPayload . "." . $base64UrlSignature;
}

/**
 * Verify JWT Token
 */
function verifyJWT($token) {
    if (empty($token)) {
        return false;
    }

    $tokenParts = explode('.', $token);
    if (count($tokenParts) !== 3) {
        return false;
    }

    list($header, $payload, $signature) = $tokenParts;

    $validSignature = base64UrlEncode(
        hash_hmac('sha256', $header . "." . $payload, JWT_SECRET_KEY, true)
    );

    if ($signature !== $validSignature) {
        return false;
    }

    $payloadData = json_decode(base64UrlDecode($payload), true);

    if (!isset($payloadData['exp']) || $payloadData['exp'] < time()) {
        return false;
    }

    return $payloadData;
}

/**
 * Get JWT from Authorization Header
 */
function getJWTFromHeader() {
    $headers = getallheaders();
    
    if (isset($headers['Authorization'])) {
        $authHeader = $headers['Authorization'];
        if (preg_match('/Bearer\s+(.*)$/i', $authHeader, $matches)) {
            return $matches[1];
        }
    }
    
    return null;
}
