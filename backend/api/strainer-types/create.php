<?php
/**
 * Create Strainer Type API Endpoint (Admin)
 * Purple Engineering - Pressure Drop Calculator
 */

include_once __DIR__ . '/../../config/cors.php';
include_once __DIR__ . '/../../config/database.php';
include_once __DIR__ . '/../../middleware/auth.php';
include_once __DIR__ . '/../../models/StrainerType.php';

try {
    // Require admin authentication
    $userData = requireAuth('admin');

    $database = new Database();
    $db = $database->getConnection();

    $strainerType = new StrainerType($db);

    $data = json_decode(file_get_contents("php://input"));

    if (!empty($data->name)) {
        $strainerType->name = $data->name;
        $strainerType->description = $data->description ?? '';
        $strainerType->image_url = $data->image_url ?? '';
        $strainerType->display_order = $data->display_order ?? 0;

        if ($strainerType->create()) {
            http_response_code(201);
            echo json_encode([
                "success" => true,
                "message" => "Strainer type created successfully"
            ]);
        } else {
            http_response_code(503);
            echo json_encode([
                "success" => false,
                "message" => "Unable to create strainer type"
            ]);
        }
    } else {
        http_response_code(400);
        echo json_encode([
            "success" => false,
            "message" => "Unable to create strainer type. Name is required."
        ]);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "An error occurred while creating strainer type",
        "error" => $e->getMessage()
    ]);
}
