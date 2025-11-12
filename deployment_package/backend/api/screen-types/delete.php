<?php
/**
 * Delete Screen Type API Endpoint (Admin)
 * Purple Engineering - Pressure Drop Calculator
 */

include_once __DIR__ . '/../../config/cors.php';
include_once __DIR__ . '/../../config/database.php';
include_once __DIR__ . '/../../middleware/auth.php';
include_once __DIR__ . '/../../models/ScreenType.php';

try {
    // Check authentication
    $userData = requireAuth('admin');

    $database = new Database();
    $db = $database->getConnection();

    $screenType = new ScreenType($db);

    // Get posted data
    $data = json_decode(file_get_contents("php://input"));

    if (!empty($data->id)) {
        $screenType->id = $data->id;

        // Check if screen type exists
        if (!$screenType->readOne()) {
            http_response_code(404);
            echo json_encode([
                "success" => false,
                "message" => "Screen type not found."
            ]);
            exit();
        }

        // Delete the screen type
        if ($screenType->delete()) {
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Screen type was deleted successfully."
            ]);
        } else {
            http_response_code(503);
            echo json_encode([
                "success" => false,
                "message" => "Unable to delete screen type. Database error occurred."
            ]);
        }
    } else {
        http_response_code(400);
        echo json_encode([
            "success" => false,
            "message" => "Unable to delete screen type. ID is required."
        ]);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "An error occurred while deleting screen type",
        "error" => $e->getMessage()
    ]);
}
