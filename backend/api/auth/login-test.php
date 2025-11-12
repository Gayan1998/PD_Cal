<?php
/**
 * Debug Login API - Log what we receive
 */

include_once __DIR__ . '/../../config/cors.php';

// Log the raw input
$rawInput = file_get_contents("php://input");
error_log("Raw input: " . $rawInput);

// Log the decoded data
$data = json_decode($rawInput);
error_log("Decoded username: " . ($data->username ?? 'NOT SET'));
error_log("Decoded password: " . ($data->password ?? 'NOT SET'));
error_log("Username empty check: " . (empty($data->username) ? 'YES' : 'NO'));
error_log("Password empty check: " . (empty($data->password) ? 'YES' : 'NO'));

include_once __DIR__ . '/../../config/database.php';
include_once __DIR__ . '/../../config/jwt.php';
include_once __DIR__ . '/../../models/User.php';

try {
    $database = new Database();
    $db = $database->getConnection();

    $user = new User($db);

    if (!empty($data->username) && !empty($data->password)) {
        
        $user->username = $data->username;
        $user->password = $data->password;

        error_log("Attempting login for user: " . $user->username);

        if ($user->login()) {
            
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
            error_log("Login failed for user: " . $user->username);
            http_response_code(401);
            echo json_encode([
                "success" => false,
                "message" => "Invalid username or password"
            ]);
        }
    } else {
        error_log("Missing credentials - username: " . ($data->username ?? 'NULL') . ", password: " . ($data->password ?? 'NULL'));
        http_response_code(400);
        echo json_encode([
            "success" => false,
            "message" => "Username and password are required"
        ]);
    }
} catch (Exception $e) {
    error_log("Login exception: " . $e->getMessage());
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "An error occurred during login",
        "error" => $e->getMessage()
    ]);
}
