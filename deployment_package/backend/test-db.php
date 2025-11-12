<?php
/**
 * Database Connection Test
 * Upload this to your SiteGround server and access via browser
 * URL: https://your-domain.com/backend/test-db.php
 */

// REPLACE with your actual SiteGround credentials
$host = "localhost";
$db_name = "YOUR_DATABASE_NAME";
$username = "YOUR_DATABASE_USER";
$password = "YOUR_DATABASE_PASSWORD";

echo "<h2>Database Connection Test</h2>";
echo "<p>Testing connection to database: <strong>$db_name</strong></p>";

try {
    $conn = new PDO(
        "mysql:host=$host;dbname=$db_name",
        $username,
        $password
    );
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "<p style='color: green;'>✓ SUCCESS! Database connected successfully.</p>";
    
    // Test if users table exists
    $stmt = $conn->query("SHOW TABLES LIKE 'users'");
    if ($stmt->rowCount() > 0) {
        echo "<p style='color: green;'>✓ 'users' table found.</p>";
        
        // Count users
        $stmt = $conn->query("SELECT COUNT(*) as count FROM users");
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        echo "<p>Users in database: <strong>" . $result['count'] . "</strong></p>";
    } else {
        echo "<p style='color: orange;'>⚠ Warning: 'users' table not found. Did you import schema.sql?</p>";
    }
    
    // List all tables
    echo "<h3>Tables in database:</h3><ul>";
    $stmt = $conn->query("SHOW TABLES");
    while ($row = $stmt->fetch(PDO::FETCH_NUM)) {
        echo "<li>" . $row[0] . "</li>";
    }
    echo "</ul>";
    
} catch(PDOException $e) {
    echo "<p style='color: red;'>✗ ERROR: " . $e->getMessage() . "</p>";
    echo "<h3>Troubleshooting Steps:</h3>";
    echo "<ol>";
    echo "<li>Verify database name, username, and password in SiteGround MySQL panel</li>";
    echo "<li>Ensure the user is added to the database with ALL PRIVILEGES</li>";
    echo "<li>Check that you're using 'localhost' as the host</li>";
    echo "<li>Verify the database exists and is not empty</li>";
    echo "</ol>";
}

// Security note
echo "<hr><p style='color: red;'><strong>IMPORTANT:</strong> Delete this file after testing!</p>";
?>
