<?php
/**
 * Login API Endpoint
 * Purple Engineering - Pressure Drop Calculator
 */

include_once __DIR__ . '/../../config/cors.php';
include_once __DIR__ . '/../../config/database.php';
include_once __DIR__ . '/../../config/jwt.php';
include_once __DIR__ . '/../../models/User.php';

try {
    $database = new Database();
    $db = $database->getConnection();

    $user = new User($db);

    // Get posted data
    $data = json_decode(file_get_contents("php://input"));

    // Check if username and password are provided
    if (!empty($data->username) && !empty($data->password)) {
        
        $user->username = $data->username;
        $user->password = $data->password;

        // Attempt login
        if ($user->login()) {
            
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
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "An error occurred during login",
        "error" => $e->getMessage()
    ]);
}
