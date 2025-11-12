<?php
/**
 * PHP Error Display for Debugging
 * REMOVE THIS FILE AFTER DEBUGGING!
 */

// Enable error reporting
error_reporting(E_ALL);
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);

// Test PHP version
echo "<h2>PHP Diagnostics</h2>";
echo "<p><strong>PHP Version:</strong> " . phpversion() . "</p>";

// Test database connection
echo "<h3>Database Connection Test:</h3>";
try {
    $host = "localhost";
    $db_name = "dbbhqqwfplgx5x";
    $username = "utztgljcnqjan";
    $password = "#d1@42o31`^$";
    
    $conn = new PDO(
        "mysql:host=" . $host . ";dbname=" . $db_name,
        $username,
        $password
    );
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    echo "<p style='color: green;'>✅ Database connection successful!</p>";
    
    // Test if users table exists
    $stmt = $conn->query("SHOW TABLES LIKE 'users'");
    if ($stmt->rowCount() > 0) {
        echo "<p style='color: green;'>✅ Users table exists</p>";
        
        // Check if there are any users
        $stmt = $conn->query("SELECT COUNT(*) as count FROM users");
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        echo "<p>Users in database: " . $result['count'] . "</p>";
    } else {
        echo "<p style='color: red;'>❌ Users table does not exist!</p>";
    }
    
} catch(PDOException $e) {
    echo "<p style='color: red;'>❌ Database connection failed: " . $e->getMessage() . "</p>";
}

// Test file includes
echo "<h3>File Structure Test:</h3>";
$files_to_check = [
    'config/cors.php',
    'config/database.php',
    'config/jwt.php',
    'models/User.php',
    'api/auth/login.php'
];

foreach ($files_to_check as $file) {
    if (file_exists($file)) {
        echo "<p style='color: green;'>✅ $file exists</p>";
    } else {
        echo "<p style='color: red;'>❌ $file NOT FOUND</p>";
    }
}

// Test JWT functions
echo "<h3>JWT Functions Test:</h3>";
if (file_exists('config/jwt.php')) {
    include_once 'config/jwt.php';
    if (function_exists('generateJWT')) {
        echo "<p style='color: green;'>✅ generateJWT function exists</p>";
    } else {
        echo "<p style='color: red;'>❌ generateJWT function NOT FOUND</p>";
    }
} else {
    echo "<p style='color: red;'>❌ jwt.php file not found</p>";
}

// Test PHP extensions
echo "<h3>Required PHP Extensions:</h3>";
$extensions = ['PDO', 'pdo_mysql', 'json', 'openssl'];
foreach ($extensions as $ext) {
    if (extension_loaded($ext)) {
        echo "<p style='color: green;'>✅ $ext loaded</p>";
    } else {
        echo "<p style='color: red;'>❌ $ext NOT loaded</p>";
    }
}

echo "<hr>";
echo "<p><strong>⚠️ IMPORTANT:</strong> Delete this file after debugging!</p>";
?>
