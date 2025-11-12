<?php
/**
 * Simple Database Connection Test
 * Upload this to SiteGround to test database connectivity
 * DELETE AFTER TESTING!
 */

error_reporting(E_ALL);
ini_set('display_errors', 1);

echo "<!DOCTYPE html>";
echo "<html><head><title>Database Test</title></head><body>";
echo "<h2>Database Connection Test</h2>";

// Your database credentials
$host = "localhost";
$db_name = "dbbhqqwfplgx5x";
$username = "utztgljcnqjan";
$password = "#d1@42o31`^$";

try {
    // Attempt connection
    $pdo = new PDO(
        "mysql:host=$host;dbname=$db_name",
        $username,
        $password
    );
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "<p style='color: green; font-weight: bold;'>✅ Database connected successfully!</p>";
    
    // Test if users table exists
    echo "<h3>Testing Users Table:</h3>";
    $stmt = $pdo->query("SHOW TABLES LIKE 'users'");
    if ($stmt->rowCount() > 0) {
        echo "<p style='color: green;'>✅ Users table exists</p>";
        
        // Count users
        $stmt = $pdo->query("SELECT COUNT(*) as count FROM users");
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        echo "<p>Total users in database: <strong>" . $result['count'] . "</strong></p>";
        
        // Show user columns
        echo "<h3>Users Table Structure:</h3>";
        $stmt = $pdo->query("DESCRIBE users");
        echo "<table border='1' cellpadding='5'>";
        echo "<tr><th>Field</th><th>Type</th><th>Null</th><th>Key</th></tr>";
        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            echo "<tr>";
            echo "<td>" . $row['Field'] . "</td>";
            echo "<td>" . $row['Type'] . "</td>";
            echo "<td>" . $row['Null'] . "</td>";
            echo "<td>" . $row['Key'] . "</td>";
            echo "</tr>";
        }
        echo "</table>";
        
    } else {
        echo "<p style='color: red;'>❌ Users table does NOT exist!</p>";
        echo "<p><strong>Solution:</strong> Import database/schema.sql via phpMyAdmin</p>";
    }
    
    // Test other tables
    echo "<h3>All Tables in Database:</h3>";
    $stmt = $pdo->query("SHOW TABLES");
    $tables = $stmt->fetchAll(PDO::FETCH_COLUMN);
    if (count($tables) > 0) {
        echo "<ul>";
        foreach ($tables as $table) {
            echo "<li>$table</li>";
        }
        echo "</ul>";
    } else {
        echo "<p style='color: orange;'>⚠️ No tables found. Database is empty.</p>";
    }
    
} catch(PDOException $e) {
    echo "<p style='color: red; font-weight: bold;'>❌ Database Connection FAILED!</p>";
    echo "<p><strong>Error:</strong> " . $e->getMessage() . "</p>";
    echo "<p><strong>Error Code:</strong> " . $e->getCode() . "</p>";
    
    echo "<h3>Common Solutions:</h3>";
    echo "<ol>";
    echo "<li><strong>Check database name:</strong> Go to SiteGround → Site Tools → MySQL → Databases</li>";
    echo "<li><strong>Check username/password:</strong> Verify credentials in SiteGround</li>";
    echo "<li><strong>Database doesn't exist:</strong> Create it in SiteGround MySQL Manager</li>";
    echo "<li><strong>User permissions:</strong> Ensure user has ALL PRIVILEGES on the database</li>";
    echo "</ol>";
}

echo "<hr>";
echo "<p style='color: red; font-weight: bold;'>⚠️ IMPORTANT: DELETE THIS FILE AFTER TESTING!</p>";
echo "<p>This file exposes your database credentials.</p>";
echo "</body></html>";
?>
