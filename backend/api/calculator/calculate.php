<?php
/**
 * Calculate Pressure Drop API Endpoint
 * Purple Engineering - Pressure Drop Calculator
 * 
 * Formula: ΔP = (Q / Cv)² × Cr × SG
 * Where:
 * - Q = Flow rate (gpm)
 * - Cv = Flow coefficient
 * - Cr = Correction factor
 * - SG = Specific gravity (default 1.0)
 */

include_once __DIR__ . '/../../config/cors.php';
include_once __DIR__ . '/../../config/database.php';
include_once __DIR__ . '/../../models/StrainerSize.php';
include_once __DIR__ . '/../../models/ScreenType.php';
include_once __DIR__ . '/../../models/Setting.php';

try {
    $database = new Database();
    $db = $database->getConnection();

    // Get posted data
    $data = json_decode(file_get_contents("php://input"));

    // Validate required fields
    if (empty($data->strainer_size_id) || empty($data->screen_type_id) || empty($data->flow_rate)) {
        http_response_code(400);
        echo json_encode([
            "success" => false,
            "message" => "Missing required fields: strainer_size_id, screen_type_id, flow_rate"
        ]);
        exit();
    }

    // Get strainer size (for Cv)
    $strainerSize = new StrainerSize($db);
    $strainerSize->id = $data->strainer_size_id;

    if (!$strainerSize->readOne()) {
        http_response_code(404);
        echo json_encode([
            "success" => false,
            "message" => "Strainer size not found"
        ]);
        exit();
    }

    // Get screen type (for Cr)
    $screenType = new ScreenType($db);
    $screenType->id = $data->screen_type_id;

    if (!$screenType->readOne()) {
        http_response_code(404);
        echo json_encode([
            "success" => false,
            "message" => "Screen type not found"
        ]);
        exit();
    }

    // Get calculation parameters
    $flowRate = floatval($data->flow_rate);
    $flowCoefficient = floatval($strainerSize->flow_coefficient);
    $correctionFactor = floatval($screenType->correction_factor);
    $specificGravity = isset($data->specific_gravity) ? floatval($data->specific_gravity) : 1.0;
    $flowRateUnit = isset($data->flow_rate_unit) ? $data->flow_rate_unit : 'gpm';

    // Validate flow rate
    if ($flowRate <= 0) {
        http_response_code(400);
        echo json_encode([
            "success" => false,
            "message" => "Flow rate must be greater than zero"
        ]);
        exit();
    }

    // Calculate pressure drop: ΔP = (Q / Cv)² × Cr × SG
    $pressureDrop = pow(($flowRate / $flowCoefficient), 2) * $correctionFactor * $specificGravity;
    $pressureDrop = round($pressureDrop, 4);

    // Get critical threshold from settings
    $setting = new Setting($db);
    $setting->setting_key = 'critical_threshold';
    $criticalThreshold = 25; // Default value

    if ($setting->readByKey()) {
        $criticalThreshold = floatval($setting->setting_value);
    }

    // Check if critical
    $isCritical = $pressureDrop > $criticalThreshold;

    // Get pressure unit from settings
    $setting->setting_key = 'pressure_unit';
    $pressureUnit = 'psi'; // Default value

    if ($setting->readByKey()) {
        $pressureUnit = $setting->setting_value;
    }

    // Prepare response
    http_response_code(200);
    echo json_encode([
        "success" => true,
        "pressure_drop" => $pressureDrop,
        "pressure_unit" => $pressureUnit,
        "is_critical" => $isCritical,
        "critical_threshold" => $criticalThreshold,
        "calculation_details" => [
            "flow_rate" => $flowRate,
            "flow_rate_unit" => $flowRateUnit,
            "flow_coefficient" => $flowCoefficient,
            "correction_factor" => $correctionFactor,
            "specific_gravity" => $specificGravity,
            "strainer_name" => $strainerSize->strainer_model,
            "strainer_size" => $strainerSize->size,
            "screen_type" => $screenType->name
        ]
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "An error occurred during calculation",
        "error" => $e->getMessage()
    ]);
}
