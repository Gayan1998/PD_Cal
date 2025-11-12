<?php
/**
 * Read Strainer Types API Endpoint
 * Purple Engineering - Pressure Drop Calculator
 */

include_once __DIR__ . '/../../config/cors.php';
include_once __DIR__ . '/../../config/database.php';
include_once __DIR__ . '/../../models/StrainerType.php';

try {
    $database = new Database();
    $db = $database->getConnection();

    $strainerType = new StrainerType($db);

    $stmt = $strainerType->read();
    $num = $stmt->rowCount();

    if ($num > 0) {
        $strainer_types_arr = array();

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            extract($row);
            
            $item = array(
                "id" => $id,
                "name" => $name,
                "description" => $description,
                "image_url" => $image_url,
                "display_order" => $display_order,
                "created_at" => $created_at
            );

            array_push($strainer_types_arr, $item);
        }

        http_response_code(200);
        echo json_encode([
            "success" => true,
            "data" => $strainer_types_arr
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
        "message" => "An error occurred while reading strainer types",
        "error" => $e->getMessage()
    ]);
}
