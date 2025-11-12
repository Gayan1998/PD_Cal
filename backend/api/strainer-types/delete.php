<?php
/**
 * Delete Strainer Type API Endpoint (Admin)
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

    if (!empty($data->id)) {
        $strainerType->id = $data->id;

        if ($strainerType->delete()) {
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Strainer type deleted successfully"
            ]);
        } else {
            http_response_code(503);
            echo json_encode([
                "success" => false,
                "message" => "Unable to delete strainer type"
            ]);
        }
    } else {
        http_response_code(400);
        echo json_encode([
            "success" => false,
            "message" => "Unable to delete strainer type. ID is required."
        ]);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "An error occurred while deleting strainer type",
        "error" => $e->getMessage()
    ]);
}
