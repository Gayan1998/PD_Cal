<?php
/**
 * Database Configuration - PRODUCTION TEMPLATE
 * Purple Engineering - Pressure Drop Calculator
 * 
 * INSTRUCTIONS:
 * 1. Copy this file to database.php
 * 2. Fill in your production database credentials
 * 3. Delete this template file after setup
 */

class Database {
    // TODO: Update these with your cPanel database credentials
    private $host = 'localhost';                      // Usually 'localhost', check with hosting provider
    private $db_name = 'YOUR_DATABASE_NAME';          // e.g., prplcomau_pdcalc
    private $username = 'YOUR_DATABASE_USERNAME';     // e.g., prplcomau_pdcalc_user
    private $password = 'YOUR_DATABASE_PASSWORD';     // Strong password from cPanel
    public $conn;

    public function __construct() {
        // Production credentials are set above
    }

    /**
     * Get database connection
     */
    public function getConnection() {
        $this->conn = null;

        try {
            $this->conn = new PDO(
                'mysql:host=' . $this->host . ';dbname=' . $this->db_name,
                $this->username,
                $this->password
            );
            $this->conn->exec('set names utf8');
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        } catch (PDOException $exception) {
            // Log error securely in production
            error_log('Database connection error: ' . $exception->getMessage());
            
            echo json_encode([
                'success' => false,
                'message' => 'Database connection error. Please contact support.'
            ]);
            exit();
        }

        return $this->conn;
    }
}
