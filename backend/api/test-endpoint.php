<?php
/**
 * Direct API Test with Error Display
 * Copy this to: backend/api/test-endpoint.php
 */

// Force error display
error_reporting(E_ALL);
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);

echo "<!-- Starting test endpoint -->\n";
echo "<!-- Current directory: " . __DIR__ . " -->\n";
echo "<!-- Script: " . __FILE__ . " -->\n";

// Test if files exist
$corsPath = __DIR__ . '/../../config/cors.php';
$dbPath = __DIR__ . '/../../config/database.php';
$modelPath = __DIR__ . '/../../models/ScreenType.php';

echo "<!-- Checking cors.php: " . (file_exists($corsPath) ? realpath($corsPath) : "NOT FOUND") . " -->\n";
echo "<!-- Checking database.php: " . (file_exists($dbPath) ? realpath($dbPath) : "NOT FOUND") . " -->\n";
echo "<!-- Checking ScreenType.php: " . (file_exists($modelPath) ? realpath($modelPath) : "NOT FOUND") . " -->\n";

// Try to include them
echo "<!-- Including cors.php -->\n";
include_once __DIR__ . '/../../config/cors.php';
echo "<!-- cors.php included -->\n";

echo "<!-- Including database.php -->\n";
include_once __DIR__ . '/../../config/database.php';
echo "<!-- database.php included -->\n";

echo "<!-- Including ScreenType.php -->\n";
include_once __DIR__ . '/../../models/ScreenType.php';
echo "<!-- ScreenType.php included -->\n";

echo "<!-- Testing Database class -->\n";
if (!class_exists('Database')) {
    die("ERROR: Database class not found!");
}

echo "<!-- Creating Database instance -->\n";
$database = new Database();
echo "<!-- Getting connection -->\n";
$db = $database->getConnection();
echo "<!-- Connection obtained -->\n";

if (!class_exists('ScreenType')) {
    die("ERROR: ScreenType class not found!");
}

echo "<!-- Creating ScreenType instance -->\n";
$screenType = new ScreenType($db);
echo "<!-- Reading data -->\n";
$stmt = $screenType->read();
$num = $stmt->rowCount();

echo "<!-- Found $num rows -->\n";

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
echo json_encode(array(
    "success" => true,
    "data" => $screen_types_arr
));
