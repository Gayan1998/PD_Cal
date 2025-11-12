<?php
/**
 * Update Strainer Type API Endpoint (Admin)
 * Purple Engineering - Pressure Drop Calculator
 */

include_once __DIR__ . '/../../config/cors.php';
include_once __DIR__ . '/../../config/database.php';
include_once __DIR__ . '/../../middleware/auth.php';
include_once __DIR__ . '/../../models/StrainerType.php';

try {
    $userData = requireAuth('admin');

    $database = new Database();
    $db = $database->getConnection();

    $strainerType = new StrainerType($db);

    $data = json_decode(file_get_contents("php://input"));

    if (!empty($data->id) && !empty($data->name)) {
        $strainerType->id = $data->id;
        $strainerType->name = $data->name;
        $strainerType->description = $data->description ?? '';
        $strainerType->image_url = $data->image_url ?? '';
        $strainerType->display_order = $data->display_order ?? 0;

        if ($strainerType->update()) {
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Strainer type updated successfully"
            ]);
        } else {
            http_response_code(503);
            echo json_encode([
                "success" => false,
                "message" => "Unable to update strainer type"
            ]);
        }
    } else {
        http_response_code(400);
        echo json_encode([
            "success" => false,
            "message" => "Unable to update strainer type. ID and name are required."
        ]);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "An error occurred while updating strainer type",
        "error" => $e->getMessage()
    ]);
}
