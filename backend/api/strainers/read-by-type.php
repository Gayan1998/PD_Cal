<?php
/**
 * Read Strainers by Type API Endpoint
 * Purple Engineering - Pressure Drop Calculator
 */

include_once __DIR__ . '/../../config/cors.php';
include_once __DIR__ . '/../../config/database.php';
include_once __DIR__ . '/../../models/Strainer.php';

try {
    $database = new Database();
    $db = $database->getConnection();

    $strainer = new Strainer($db);

    // Get type_id from query parameter
    $type_id = isset($_GET['type_id']) ? $_GET['type_id'] : null;

    if ($type_id) {
        $strainer->strainer_type_id = $type_id;
        $stmt = $strainer->readByType();
    } else {
        $stmt = $strainer->read();
    }

    $num = $stmt->rowCount();

    if ($num > 0) {
        $strainers_arr = array();

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            extract($row);
            
            $item = array(
                "id" => $id,
                "strainer_type_id" => $strainer_type_id,
                "type_name" => $type_name,
                "model" => $model,
                "manufacturer" => $manufacturer,
                "description" => $description,
                "created_at" => $created_at
            );

            array_push($strainers_arr, $item);
        }

        http_response_code(200);
        echo json_encode([
            "success" => true,
            "data" => $strainers_arr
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
        "message" => "An error occurred while reading strainers",
        "error" => $e->getMessage()
    ]);
}
