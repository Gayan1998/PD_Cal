<?php
/**
 * StrainerSize Model
 * Purple Engineering - Pressure Drop Calculator
 */

class StrainerSize {
    private $conn;
    private $table_name = "strainer_sizes";

    public $id;
    public $strainer_id;
    public $size;
    public $size_value;
    public $size_unit;
    public $flow_coefficient;
    public $max_flow_rate;
    public $max_pressure;
    public $created_at;
    public $strainer_model;

    public function __construct($db) {
        $this->conn = $db;
    }

    /**
     * Read all strainer sizes
     */
    public function read() {
        $query = "SELECT ss.*, s.model as strainer_model 
                  FROM " . $this->table_name . " ss
                  LEFT JOIN strainers s ON ss.strainer_id = s.id
                  ORDER BY ss.size_value ASC";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute();

        return $stmt;
    }

    /**
     * Read sizes by strainer
     */
    public function readByStrainer() {
        $query = "SELECT ss.*, s.model as strainer_model 
                  FROM " . $this->table_name . " ss
                  LEFT JOIN strainers s ON ss.strainer_id = s.id
                  WHERE ss.strainer_id = :strainer_id
                  ORDER BY ss.size_value ASC";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':strainer_id', $this->strainer_id);
        $stmt->execute();

        return $stmt;
    }

    /**
     * Read one strainer size
     */
    public function readOne() {
        $query = "SELECT ss.*, s.model as strainer_model 
                  FROM " . $this->table_name . " ss
                  LEFT JOIN strainers s ON ss.strainer_id = s.id
                  WHERE ss.id = :id LIMIT 1";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $this->id);
        $stmt->execute();

        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($row) {
            $this->strainer_id = $row['strainer_id'];
            $this->size = $row['size'];
            $this->size_value = $row['size_value'];
            $this->size_unit = $row['size_unit'];
            $this->flow_coefficient = $row['flow_coefficient'];
            $this->max_flow_rate = $row['max_flow_rate'];
            $this->max_pressure = $row['max_pressure'];
            $this->created_at = $row['created_at'];
            $this->strainer_model = $row['strainer_model'];
            return true;
        }

        return false;
    }

    /**
     * Create strainer size
     */
    public function create() {
        $query = "INSERT INTO " . $this->table_name . " 
                  SET strainer_id=:strainer_id, size=:size, size_value=:size_value, 
                      size_unit=:size_unit, flow_coefficient=:flow_coefficient, 
                      max_flow_rate=:max_flow_rate, max_pressure=:max_pressure";
        
        $stmt = $this->conn->prepare($query);

        $this->strainer_id = htmlspecialchars(strip_tags($this->strainer_id));
        $this->size = htmlspecialchars(strip_tags($this->size));
        $this->size_value = htmlspecialchars(strip_tags($this->size_value));
        $this->size_unit = htmlspecialchars(strip_tags($this->size_unit));
        $this->flow_coefficient = htmlspecialchars(strip_tags($this->flow_coefficient));
        $this->max_flow_rate = htmlspecialchars(strip_tags($this->max_flow_rate));
        $this->max_pressure = htmlspecialchars(strip_tags($this->max_pressure));

        $stmt->bindParam(':strainer_id', $this->strainer_id);
        $stmt->bindParam(':size', $this->size);
        $stmt->bindParam(':size_value', $this->size_value);
        $stmt->bindParam(':size_unit', $this->size_unit);
        $stmt->bindParam(':flow_coefficient', $this->flow_coefficient);
        $stmt->bindParam(':max_flow_rate', $this->max_flow_rate);
        $stmt->bindParam(':max_pressure', $this->max_pressure);

        if ($stmt->execute()) {
            return true;
        }

        return false;
    }

    /**
     * Update strainer size
     */
    public function update() {
        $query = "UPDATE " . $this->table_name . " 
                  SET strainer_id=:strainer_id, size=:size, size_value=:size_value, 
                      size_unit=:size_unit, flow_coefficient=:flow_coefficient, 
                      max_flow_rate=:max_flow_rate, max_pressure=:max_pressure
                  WHERE id=:id";
        
        $stmt = $this->conn->prepare($query);

        $this->strainer_id = htmlspecialchars(strip_tags($this->strainer_id));
        $this->size = htmlspecialchars(strip_tags($this->size));
        $this->size_value = htmlspecialchars(strip_tags($this->size_value));
        $this->size_unit = htmlspecialchars(strip_tags($this->size_unit));
        $this->flow_coefficient = htmlspecialchars(strip_tags($this->flow_coefficient));
        $this->max_flow_rate = htmlspecialchars(strip_tags($this->max_flow_rate));
        $this->max_pressure = htmlspecialchars(strip_tags($this->max_pressure));
        $this->id = htmlspecialchars(strip_tags($this->id));

        $stmt->bindParam(':strainer_id', $this->strainer_id);
        $stmt->bindParam(':size', $this->size);
        $stmt->bindParam(':size_value', $this->size_value);
        $stmt->bindParam(':size_unit', $this->size_unit);
        $stmt->bindParam(':flow_coefficient', $this->flow_coefficient);
        $stmt->bindParam(':max_flow_rate', $this->max_flow_rate);
        $stmt->bindParam(':max_pressure', $this->max_pressure);
        $stmt->bindParam(':id', $this->id);

        if ($stmt->execute()) {
            return true;
        }

        return false;
    }

    /**
     * Delete strainer size
     */
    public function delete() {
        $query = "DELETE FROM " . $this->table_name . " WHERE id = :id";
        
        $stmt = $this->conn->prepare($query);

        $this->id = htmlspecialchars(strip_tags($this->id));
        $stmt->bindParam(':id', $this->id);

        try {
            if ($stmt->execute()) {
                // Check if any rows were affected
                if ($stmt->rowCount() > 0) {
                    return true;
                }
                // No rows affected means ID doesn't exist
                return false;
            }
            return false;
        } catch (PDOException $e) {
            // Log the error for debugging
            error_log("StrainerSize delete error: " . $e->getMessage());
            return false;
        }
    }
}
