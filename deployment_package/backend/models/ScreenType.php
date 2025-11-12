<?php
/**
 * ScreenType Model
 * Purple Engineering - Pressure Drop Calculator
 */

class ScreenType {
    private $conn;
    private $table_name = "screen_types";

    public $id;
    public $name;
    public $mesh_number;
    public $correction_factor;
    public $description;
    public $micron_rating;
    public $display_order;
    public $created_at;

    public function __construct($db) {
        $this->conn = $db;
    }

    /**
     * Read all screen types
     */
    public function read() {
        $query = "SELECT * FROM " . $this->table_name . " ORDER BY display_order ASC, mesh_number ASC";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute();

        return $stmt;
    }

    /**
     * Read one screen type
     */
    public function readOne() {
        $query = "SELECT * FROM " . $this->table_name . " WHERE id = :id LIMIT 1";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $this->id);
        $stmt->execute();

        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($row) {
            $this->name = $row['name'];
            $this->mesh_number = $row['mesh_number'];
            $this->correction_factor = $row['correction_factor'];
            $this->description = $row['description'];
            $this->micron_rating = $row['micron_rating'];
            $this->display_order = $row['display_order'];
            $this->created_at = $row['created_at'];
            return true;
        }

        return false;
    }

    /**
     * Create screen type
     */
    public function create() {
        $query = "INSERT INTO " . $this->table_name . " 
                  SET name=:name, mesh_number=:mesh_number, correction_factor=:correction_factor, 
                      description=:description, micron_rating=:micron_rating, display_order=:display_order";
        
        $stmt = $this->conn->prepare($query);

        $this->name = htmlspecialchars(strip_tags($this->name));
        $this->mesh_number = htmlspecialchars(strip_tags($this->mesh_number));
        $this->correction_factor = htmlspecialchars(strip_tags($this->correction_factor));
        $this->description = htmlspecialchars(strip_tags($this->description));
        $this->micron_rating = htmlspecialchars(strip_tags($this->micron_rating));
        $this->display_order = htmlspecialchars(strip_tags($this->display_order));

        $stmt->bindParam(':name', $this->name);
        $stmt->bindParam(':mesh_number', $this->mesh_number);
        $stmt->bindParam(':correction_factor', $this->correction_factor);
        $stmt->bindParam(':description', $this->description);
        $stmt->bindParam(':micron_rating', $this->micron_rating);
        $stmt->bindParam(':display_order', $this->display_order);

        if ($stmt->execute()) {
            return true;
        }

        return false;
    }

    /**
     * Update screen type
     */
    public function update() {
        $query = "UPDATE " . $this->table_name . " 
                  SET name=:name, mesh_number=:mesh_number, correction_factor=:correction_factor, 
                      description=:description, micron_rating=:micron_rating, display_order=:display_order
                  WHERE id=:id";
        
        $stmt = $this->conn->prepare($query);

        $this->name = htmlspecialchars(strip_tags($this->name));
        $this->mesh_number = htmlspecialchars(strip_tags($this->mesh_number));
        $this->correction_factor = htmlspecialchars(strip_tags($this->correction_factor));
        $this->description = htmlspecialchars(strip_tags($this->description));
        $this->micron_rating = htmlspecialchars(strip_tags($this->micron_rating));
        $this->display_order = htmlspecialchars(strip_tags($this->display_order));
        $this->id = htmlspecialchars(strip_tags($this->id));

        $stmt->bindParam(':name', $this->name);
        $stmt->bindParam(':mesh_number', $this->mesh_number);
        $stmt->bindParam(':correction_factor', $this->correction_factor);
        $stmt->bindParam(':description', $this->description);
        $stmt->bindParam(':micron_rating', $this->micron_rating);
        $stmt->bindParam(':display_order', $this->display_order);
        $stmt->bindParam(':id', $this->id);

        if ($stmt->execute()) {
            return true;
        }

        return false;
    }

    /**
     * Delete screen type
     */
    public function delete() {
        $query = "DELETE FROM " . $this->table_name . " WHERE id = :id";
        
        $stmt = $this->conn->prepare($query);

        $this->id = htmlspecialchars(strip_tags($this->id));
        $stmt->bindParam(':id', $this->id);

        if ($stmt->execute()) {
            return true;
        }

        return false;
    }
}
