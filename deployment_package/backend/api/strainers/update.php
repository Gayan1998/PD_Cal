<?php
/**
 * Update Strainer API Endpoint (Admin)
 * Purple Engineering - Pressure Drop Calculator
 */

include_once __DIR__ . '/../../config/cors.php';
include_once __DIR__ . '/../../config/database.php';
include_once __DIR__ . '/../../middleware/auth.php';
include_once __DIR__ . '/../../models/Strainer.php';

try {
    // Check authentication
    $userData = requireAuth('admin');

    $database = new Database();
    $db = $database->getConnection();

    $strainer = new Strainer($db);

    // Get posted data
    $data = json_decode(file_get_contents("php://input"));

    if (
        !empty($data->id) &&
        !empty($data->strainer_type_id) &&
        !empty($data->model)
    ) {
        $strainer->id = $data->id;
        $strainer->strainer_type_id = $data->strainer_type_id;
        $strainer->model = $data->model;
        $strainer->description = $data->description ?? '';

        if ($strainer->update()) {
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Strainer was updated successfully."
            ]);
        } else {
            http_response_code(503);
            echo json_encode([
                "success" => false,
                "message" => "Unable to update strainer."
            ]);
        }
    } else {
        http_response_code(400);
        echo json_encode([
            "success" => false,
            "message" => "Unable to update strainer. Data is incomplete."
        ]);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "An error occurred while updating strainer",
        "error" => $e->getMessage()
    ]);
}
