<?php
/**
 * CORS Configuration
 * Purple Engineering - Pressure Drop Calculator
 * Include this file at the top of all API endpoints
 */

$environmentOrigins = [
    'production' => [
        'https://cal.prpl.com.au',
        'http://cal.prpl.com.au',
        'https://www.cal.prpl.com.au',
        'http://www.cal.prpl.com.au',
        'https://pdcal.prpl.com.au',
        'http://pdcal.prpl.com.au',
        'https://www.pdcal.prpl.com.au',
        'http://www.pdcal.prpl.com.au',
    ],
    'local' => [
        'http://localhost',
        'http://localhost:3000',
        'http://127.0.0.1',
        'http://127.0.0.1:3000',
    ],
];

$determineEnvironment = function () use ($environmentOrigins) {
    $explicitEnv = getenv('APP_ENV');
    if ($explicitEnv && isset($environmentOrigins[$explicitEnv])) {
        return $explicitEnv;
    }

    $hostName = $_SERVER['HTTP_HOST'] ?? ($_SERVER['SERVER_NAME'] ?? '');
    if (stripos($hostName, 'cal.prpl.com.au') !== false || stripos($hostName, 'pdcal.prpl.com.au') !== false) {
        return 'production';
    }

    return 'local';
};

$env = $determineEnvironment();

$customOrigins = getenv('CORS_ALLOWED_ORIGINS');
$customOriginsList = [];
if ($customOrigins) {
    $customOriginsList = array_filter(array_map('trim', explode(',', $customOrigins)));
}

$allowedOrigins = $environmentOrigins[$env] ?? [];
$allowedOrigins = array_unique(array_merge($allowedOrigins, $customOriginsList));

// CORS headers are managed by .htaccess in Apache environments
// Only set headers if not running under Apache (e.g., PHP built-in server)
$isApache = isset($_SERVER['SERVER_SOFTWARE']) && 
            stripos($_SERVER['SERVER_SOFTWARE'], 'apache') !== false;

if (!$isApache && !headers_sent()) {
    $requestOrigin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $fallbackOrigin = $allowedOrigins[0] ?? '*';

    if ($requestOrigin && in_array($requestOrigin, $allowedOrigins, true)) {
        header("Access-Control-Allow-Origin: $requestOrigin");
    } elseif ($fallbackOrigin !== '*') {
        header("Access-Control-Allow-Origin: $fallbackOrigin");
    } else {
        header('Access-Control-Allow-Origin: *');
    }

    header('Vary: Origin');
    header('Access-Control-Allow-Credentials: true');
    header('Access-Control-Max-Age: 86400');
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
}

// Handle OPTIONS preflight (even under Apache, for safety)
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(200);
    exit(0);
}

// Set content type
if (!headers_sent()) {
    header('Content-Type: application/json; charset=UTF-8');
    
    // Prevent caching of API responses
    header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
    header('Cache-Control: post-check=0, pre-check=0', false);
    header('Pragma: no-cache');
    header('Expires: 0');
}
