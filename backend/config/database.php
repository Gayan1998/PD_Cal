<?php
/**
 * Database Configuration
 * Purple Engineering - Pressure Drop Calculator
 */

class Database {
    private $host = 'localhost';
    private $db_name = 'pressure_drop_calculator';
    private $username = 'root';
    private $password = '';
    public $conn;

    public function __construct() {
        // Production credentials are hardcoded above
        // No environment detection needed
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
            echo json_encode([
                'success' => false,
                'message' => 'Database connection error: ' . $exception->getMessage()
            ]);
            exit();
        }

        return $this->conn;
    }
}
