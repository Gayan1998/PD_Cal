<?php
/**
 * Read Settings API Endpoint
 * Purple Engineering - Pressure Drop Calculator
 */

include_once __DIR__ . '/../../config/cors.php';
include_once __DIR__ . '/../../config/database.php';
include_once __DIR__ . '/../../models/Setting.php';

try {
    $database = new Database();
    $db = $database->getConnection();

    $setting = new Setting($db);

    // Get key from query parameter
    $key = isset($_GET['key']) ? $_GET['key'] : null;

    if ($key) {
        $setting->setting_key = $key;
        
        if ($setting->readByKey()) {
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "key" => $setting->setting_key,
                "value" => $setting->setting_value
            ]);
        } else {
            http_response_code(404);
            echo json_encode([
                "success" => false,
                "message" => "Setting not found"
            ]);
        }
    } else {
        $stmt = $setting->read();
        $num = $stmt->rowCount();

        if ($num > 0) {
            $settings_arr = array();

            while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                extract($row);
                
                $item = array(
                    "id" => $id,
                    "setting_key" => $setting_key,
                    "setting_value" => $setting_value,
                    "updated_at" => $updated_at
                );

                array_push($settings_arr, $item);
            }

            http_response_code(200);
            echo json_encode([
                "success" => true,
                "data" => $settings_arr
            ]);
        } else {
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "data" => []
            ]);
        }
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "An error occurred while reading settings",
        "error" => $e->getMessage()
    ]);
}
