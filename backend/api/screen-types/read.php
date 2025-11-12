<?php
/**
 * Read Screen Types API Endpoint
 * Purple Engineering - Pressure Drop Calculator
 */

include_once __DIR__ . '/../../config/cors.php';
include_once __DIR__ . '/../../config/database.php';
include_once __DIR__ . '/../../models/ScreenType.php';

try {
    $database = new Database();
    $db = $database->getConnection();

    $screenType = new ScreenType($db);

    $stmt = $screenType->read();
    $num = $stmt->rowCount();

    if ($num > 0) {
        $screen_types_arr = array();

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            extract($row);
            
            $item = array(
                "id" => $id,
                "name" => $name,
                "mesh_number" => $mesh_number,
                "correction_factor" => $correction_factor,
                "description" => $description,
                "micron_rating" => $micron_rating,
                "display_order" => $display_order,
                "created_at" => $created_at
            );

            array_push($screen_types_arr, $item);
        }

        http_response_code(200);
        echo json_encode([
            "success" => true,
            "data" => $screen_types_arr
        ]);
    } else {
        http_response_code(200);
        echo json_encode([
            "success" => true,
            "data" => []
        ]);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "An error occurred while reading screen types",
        "error" => $e->getMessage()
    ]);
}
