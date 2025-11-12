<?php
/**
 * Update Settings API Endpoint (Admin)
 * Purple Engineering - Pressure Drop Calculator
 */

include_once __DIR__ . '/../../config/cors.php';
include_once __DIR__ . '/../../config/database.php';
include_once __DIR__ . '/../../middleware/auth.php';
include_once __DIR__ . '/../../models/Setting.php';

try {
    $userData = requireAuth('admin');

    $database = new Database();
    $db = $database->getConnection();

    $setting = new Setting($db);

    $data = json_decode(file_get_contents("php://input"));

    if (!empty($data->setting_key) && isset($data->setting_value)) {
        $setting->setting_key = $data->setting_key;
        $setting->setting_value = $data->setting_value;

        if ($setting->update()) {
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Setting updated successfully"
            ]);
        } else {
            http_response_code(503);
            echo json_encode([
                "success" => false,
                "message" => "Unable to update setting"
            ]);
        }
    } else {
        http_response_code(400);
        echo json_encode([
            "success" => false,
            "message" => "Setting key and value are required"
        ]);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "An error occurred while updating setting",
        "error" => $e->getMessage()
    ]);
}
