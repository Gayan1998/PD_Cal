<?php
/**
 * Setting Model
 * Purple Engineering - Pressure Drop Calculator
 */

class Setting {
    private $conn;
    private $table_name = "settings";

    public $id;
    public $setting_key;
    public $setting_value;
    public $updated_at;

    public function __construct($db) {
        $this->conn = $db;
    }

    /**
     * Read all settings
     */
    public function read() {
        $query = "SELECT * FROM " . $this->table_name . " ORDER BY setting_key ASC";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute();

        return $stmt;
    }

    /**
     * Read setting by key
     */
    public function readByKey() {
        $query = "SELECT * FROM " . $this->table_name . " WHERE setting_key = :setting_key LIMIT 1";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':setting_key', $this->setting_key);
        $stmt->execute();

        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($row) {
            $this->id = $row['id'];
            $this->setting_value = $row['setting_value'];
            $this->updated_at = $row['updated_at'];
            return true;
        }

        return false;
    }

    /**
     * Update setting
     */
    public function update() {
        $query = "UPDATE " . $this->table_name . " 
                  SET setting_value=:setting_value
                  WHERE setting_key=:setting_key";
        
        $stmt = $this->conn->prepare($query);

        $this->setting_key = htmlspecialchars(strip_tags($this->setting_key));
        $this->setting_value = htmlspecialchars(strip_tags($this->setting_value));

        $stmt->bindParam(':setting_key', $this->setting_key);
        $stmt->bindParam(':setting_value', $this->setting_value);

        if ($stmt->execute()) {
            return true;
        }

        return false;
    }

    /**
     * Create setting
     */
    public function create() {
        $query = "INSERT INTO " . $this->table_name . " 
                  SET setting_key=:setting_key, setting_value=:setting_value";
        
        $stmt = $this->conn->prepare($query);

        $this->setting_key = htmlspecialchars(strip_tags($this->setting_key));
        $this->setting_value = htmlspecialchars(strip_tags($this->setting_value));

        $stmt->bindParam(':setting_key', $this->setting_key);
        $stmt->bindParam(':setting_value', $this->setting_value);

        if ($stmt->execute()) {
            return true;
        }

        return false;
    }
}
