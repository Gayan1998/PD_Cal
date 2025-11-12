<?php
/**
 * Update Screen Type API Endpoint (Admin)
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

    if (
        !empty($data->id) &&
        !empty($data->name) &&
        !empty($data->mesh_number) &&
        !empty($data->correction_factor) &&
        !empty($data->micron_rating)
    ) {
        $screenType->id = $data->id;
        $screenType->name = $data->name;
        $screenType->mesh_number = $data->mesh_number;
        $screenType->correction_factor = $data->correction_factor;
        $screenType->micron_rating = $data->micron_rating;
        $screenType->description = $data->description ?? '';
        $screenType->display_order = $data->display_order ?? 0;

        if ($screenType->update()) {
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Screen type was updated successfully."
            ]);
        } else {
            http_response_code(503);
            echo json_encode([
                "success" => false,
                "message" => "Unable to update screen type."
            ]);
        }
    } else {
        http_response_code(400);
        echo json_encode([
            "success" => false,
            "message" => "Unable to update screen type. Data is incomplete."
        ]);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "An error occurred while updating screen type",
        "error" => $e->getMessage()
    ]);
}
