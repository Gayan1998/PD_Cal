<?php
/**
 * Strainer Model
 * Purple Engineering - Pressure Drop Calculator
 */

class Strainer {
    private $conn;
    private $table_name = "strainers";

    public $id;
    public $strainer_type_id;
    public $model;
    public $manufacturer;
    public $description;
    public $created_at;

    public function __construct($db) {
        $this->conn = $db;
    }

    /**
     * Read all strainers
     */
    public function read() {
        $query = "SELECT s.*, st.name as type_name 
                  FROM " . $this->table_name . " s
                  LEFT JOIN strainer_types st ON s.strainer_type_id = st.id
                  ORDER BY s.id DESC";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute();

        return $stmt;
    }

    /**
     * Read strainers by type
     */
    public function readByType() {
        $query = "SELECT s.*, st.name as type_name 
                  FROM " . $this->table_name . " s
                  LEFT JOIN strainer_types st ON s.strainer_type_id = st.id
                  WHERE s.strainer_type_id = :strainer_type_id
                  ORDER BY s.id DESC";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':strainer_type_id', $this->strainer_type_id);
        $stmt->execute();

        return $stmt;
    }

    /**
     * Read one strainer
     */
    public function readOne() {
        $query = "SELECT s.*, st.name as type_name 
                  FROM " . $this->table_name . " s
                  LEFT JOIN strainer_types st ON s.strainer_type_id = st.id
                  WHERE s.id = :id LIMIT 1";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $this->id);
        $stmt->execute();

        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($row) {
            $this->strainer_type_id = $row['strainer_type_id'];
            $this->model = $row['model'];
            $this->manufacturer = $row['manufacturer'];
            $this->description = $row['description'];
            $this->created_at = $row['created_at'];
            return true;
        }

        return false;
    }

    /**
     * Create strainer
     */
    public function create() {
        $query = "INSERT INTO " . $this->table_name . " 
                  SET strainer_type_id=:strainer_type_id, model=:model, 
                      manufacturer=:manufacturer, description=:description";
        
        $stmt = $this->conn->prepare($query);

        $this->strainer_type_id = htmlspecialchars(strip_tags($this->strainer_type_id));
        $this->model = htmlspecialchars(strip_tags($this->model));
        $this->manufacturer = htmlspecialchars(strip_tags($this->manufacturer));
        $this->description = htmlspecialchars(strip_tags($this->description));

        $stmt->bindParam(':strainer_type_id', $this->strainer_type_id);
        $stmt->bindParam(':model', $this->model);
        $stmt->bindParam(':manufacturer', $this->manufacturer);
        $stmt->bindParam(':description', $this->description);

        if ($stmt->execute()) {
            return true;
        }

        return false;
    }

    /**
     * Update strainer
     */
    public function update() {
        $query = "UPDATE " . $this->table_name . " 
                  SET strainer_type_id=:strainer_type_id, model=:model, 
                      manufacturer=:manufacturer, description=:description
                  WHERE id=:id";
        
        $stmt = $this->conn->prepare($query);

        $this->strainer_type_id = htmlspecialchars(strip_tags($this->strainer_type_id));
        $this->model = htmlspecialchars(strip_tags($this->model));
        $this->manufacturer = htmlspecialchars(strip_tags($this->manufacturer));
        $this->description = htmlspecialchars(strip_tags($this->description));
        $this->id = htmlspecialchars(strip_tags($this->id));

        $stmt->bindParam(':strainer_type_id', $this->strainer_type_id);
        $stmt->bindParam(':model', $this->model);
        $stmt->bindParam(':manufacturer', $this->manufacturer);
        $stmt->bindParam(':description', $this->description);
        $stmt->bindParam(':id', $this->id);

        if ($stmt->execute()) {
            return true;
        }

        return false;
    }

    /**
     * Delete strainer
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
