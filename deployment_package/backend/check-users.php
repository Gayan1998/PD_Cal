<?php
/**
 * Check Users in Database
 */

include_once 'config/database.php';

$db = new Database();
$conn = $db->getConnection();

if ($conn) {
    echo "Database connection successful\n\n";
    
    // Count users
    $stmt = $conn->query('SELECT COUNT(*) as count FROM users');
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    echo "Users in database: " . $row['count'] . "\n\n";
    
    // List users
    $stmt = $conn->query('SELECT id, username, role, created_at FROM users');
    while ($user = $stmt->fetch(PDO::FETCH_ASSOC)) {
        echo "ID: " . $user['id'] . "\n";
        echo "Username: " . $user['username'] . "\n";
        echo "Role: " . $user['role'] . "\n";
        echo "Created: " . $user['created_at'] . "\n";
        echo "---\n";
    }
} else {
    echo "Database connection failed\n";
}
