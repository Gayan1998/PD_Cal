<?php
/**
 * Update Strainer Size API Endpoint
 * Purple Engineering - Pressure Drop Calculator
 */

include_once __DIR__ . '/../../config/cors.php';
include_once __DIR__ . '/../../config/database.php';
include_once __DIR__ . '/../../middleware/auth.php';
include_once __DIR__ . '/../../models/StrainerSize.php';

try {
    // Check authentication
    $userData = requireAuth('admin');

    $database = new Database();
    $db = $database->getConnection();

    $strainerSize = new StrainerSize($db);

    // Get posted data
    $data = json_decode(file_get_contents("php://input"));

    // Validate required fields
    if (
        empty($data->id) ||
        empty($data->strainer_id) ||
        empty($data->size) ||
        !isset($data->size_value) ||
        empty($data->size_unit) ||
        !isset($data->flow_coefficient)
    ) {
        http_response_code(400);
        echo json_encode([
            "success" => false,
            "message" => "Unable to update strainer size. Required data is missing."
        ]);
        exit();
    }

    // Set strainer size property values
    $strainerSize->id = $data->id;
    $strainerSize->strainer_id = $data->strainer_id;
    $strainerSize->size = $data->size;
    $strainerSize->size_value = $data->size_value;
    $strainerSize->size_unit = $data->size_unit;
    $strainerSize->flow_coefficient = $data->flow_coefficient;
    $strainerSize->max_flow_rate = $data->max_flow_rate ?? null;
    $strainerSize->max_pressure = $data->max_pressure ?? null;

    // Update the strainer size
    if ($strainerSize->update()) {
        http_response_code(200);
        echo json_encode([
            "success" => true,
            "message" => "Strainer size was updated successfully."
        ]);
    } else {
        http_response_code(503);
        echo json_encode([
            "success" => false,
            "message" => "Unable to update strainer size."
        ]);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "An error occurred while updating strainer size",
        "error" => $e->getMessage()
    ]);
}
