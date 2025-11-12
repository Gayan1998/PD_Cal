<?php
/**
 * Delete Strainer API Endpoint (Admin)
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

    if (!empty($data->id)) {
        $strainer->id = $data->id;

        // Check if strainer exists
        if (!$strainer->readOne()) {
            http_response_code(404);
            echo json_encode([
                "success" => false,
                "message" => "Strainer not found."
            ]);
            exit();
        }

        // Delete the strainer
        if ($strainer->delete()) {
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Strainer was deleted successfully."
            ]);
        } else {
            http_response_code(503);
            echo json_encode([
                "success" => false,
                "message" => "Unable to delete strainer. Database error occurred."
            ]);
        }
    } else {
        http_response_code(400);
        echo json_encode([
            "success" => false,
            "message" => "Unable to delete strainer. ID is required."
        ]);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "An error occurred while deleting strainer",
        "error" => $e->getMessage()
    ]);
}
