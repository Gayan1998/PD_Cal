<?php
/**
 * Test Login Directly
 */

include_once 'config/database.php';
include_once 'models/User.php';

$db = new Database();
$conn = $db->getConnection();

$user = new User($conn);

// Test with admin credentials
$user->username = 'admin';
$user->password = 'admin123';

echo "Testing login with username: admin, password: admin123\n";

if ($user->login()) {
    echo "Login successful!\n";
    echo "User ID: " . $user->id . "\n";
    echo "Username: " . $user->username . "\n";
    echo "Role: " . $user->role . "\n";
} else {
    echo "Login failed!\n";
    
    // Check if user exists
    $stmt = $conn->prepare("SELECT id, username, password FROM users WHERE username = :username");
    $stmt->bindParam(':username', $user->username);
    $stmt->execute();
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($row) {
        echo "\nUser exists in database\n";
        echo "Stored password hash: " . substr($row['password'], 0, 20) . "...\n";
        
        // Test password verification
        if (password_verify('admin123', $row['password'])) {
            echo "Password verification: SUCCESS\n";
        } else {
            echo "Password verification: FAILED\n";
            echo "The stored password hash doesn't match 'admin123'\n";
        }
    } else {
        echo "\nUser does not exist in database\n";
    }
}
