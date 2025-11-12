<?php
/**
 * Read Strainer Sizes by Strainer API Endpoint
 * Purple Engineering - Pressure Drop Calculator
 */

include_once __DIR__ . '/../../config/cors.php';
include_once __DIR__ . '/../../config/database.php';
include_once __DIR__ . '/../../models/StrainerSize.php';

try {
    $database = new Database();
    $db = $database->getConnection();

    $strainerSize = new StrainerSize($db);

    // Get strainer_id from query parameter
    $strainer_id = isset($_GET['strainer_id']) ? $_GET['strainer_id'] : null;

    if (!$strainer_id) {
        http_response_code(400);
        echo json_encode([
            "success" => false,
            "message" => "strainer_id parameter is required"
        ]);
        exit();
    }

    $strainerSize->strainer_id = $strainer_id;
    $stmt = $strainerSize->readByStrainer();

    $num = $stmt->rowCount();

    if ($num > 0) {
        $sizes_arr = array();

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            extract($row);
            
            $item = array(
                "id" => $id,
                "strainer_id" => $strainer_id,
                "strainer_model" => $strainer_model,
                "size" => $size,
                "size_value" => $size_value,
                "size_unit" => $size_unit,
                "flow_coefficient" => $flow_coefficient,
                "max_flow_rate" => $max_flow_rate,
                "max_pressure" => $max_pressure,
                "created_at" => $created_at
            );

            array_push($sizes_arr, $item);
        }

        http_response_code(200);
        echo json_encode([
            "success" => true,
            "data" => $sizes_arr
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
        "message" => "An error occurred while reading strainer sizes by strainer",
        "error" => $e->getMessage()
    ]);
}
