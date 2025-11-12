<?php
/**
 * Delete Strainer Size API Endpoint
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

    // Get posted data - handle different ways data might come in
    $rawData = file_get_contents("php://input");
    $data = json_decode($rawData);

    // Debug log
    error_log("Delete request - Raw data: " . $rawData);
    error_log("Delete request - Parsed data: " . print_r($data, true));

    // Check if data was received
    if (!$data) {
        http_response_code(400);
        echo json_encode([
            "success" => false,
            "message" => "Invalid request data. Received: " . $rawData
        ]);
        exit();
    }

    if (empty($data->id)) {
        http_response_code(400);
        echo json_encode([
            "success" => false,
            "message" => "Unable to delete strainer size. ID is required."
        ]);
        exit();
    }

    $strainerSize->id = $data->id;

    // Check if strainer size exists
    if (!$strainerSize->readOne()) {
        http_response_code(404);
        echo json_encode([
            "success" => false,
            "message" => "Strainer size not found."
        ]);
        exit();
    }

    // Delete the strainer size
    if ($strainerSize->delete()) {
        http_response_code(200);
        echo json_encode([
            "success" => true,
            "message" => "Strainer size was deleted successfully."
        ]);
    } else {
        http_response_code(503);
        echo json_encode([
            "success" => false,
            "message" => "Unable to delete strainer size. Database error occurred."
        ]);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "An error occurred while deleting strainer size",
        "error" => $e->getMessage()
    ]);
}
