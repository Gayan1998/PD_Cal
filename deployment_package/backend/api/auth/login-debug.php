<?php
/**
 * Login API Endpoint - Debug Version
 * Purple Engineering - Pressure Drop Calculator
 * This version provides better error reporting
 */

// Enable error logging (for debugging)
error_reporting(E_ALL);
ini_set('log_errors', 1);
ini_set('display_errors', 0); // Don't display errors to user, log them instead

try {
    include_once __DIR__ . '/../../config/cors.php';
    include_once __DIR__ . '/../../config/database.php';
    include_once __DIR__ . '/../../config/jwt.php';
    include_once __DIR__ . '/../../models/User.php';

    $database = new Database();
    $db = $database->getConnection();

    if (!$db) {
        throw new Exception("Database connection failed");
    }

    $user = new User($db);

    // Get posted data
    $data = json_decode(file_get_contents("php://input"));

    // Check if username and password are provided
    if (!empty($data->username) && !empty($data->password)) {
        
        $user->username = $data->username;
        $user->password = $data->password;

        // Attempt login
        if ($user->login()) {
            
            // Check if generateJWT function exists
            if (!function_exists('generateJWT')) {
                throw new Exception("JWT function not found");
            }

            // Generate JWT token
            $token = generateJWT($user->id, $user->username, $user->role);

            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Login successful",
                "token" => $token,
                "user" => [
                    "id" => $user->id,
                    "username" => $user->username,
                    "role" => $user->role
                ]
            ]);
        } else {
            http_response_code(401);
            echo json_encode([
                "success" => false,
                "message" => "Invalid username or password"
            ]);
        }
    } else {
        http_response_code(400);
        echo json_encode([
            "success" => false,
            "message" => "Username and password are required"
        ]);
    }

} catch (Exception $e) {
    // Log the error
    error_log("Login API Error: " . $e->getMessage());
    error_log("Stack trace: " . $e->getTraceAsString());
    
    // Return error to client
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Server error occurred",
        "error" => $e->getMessage(), // Remove this in production!
        "file" => $e->getFile(),
        "line" => $e->getLine()
    ]);
}
?>
