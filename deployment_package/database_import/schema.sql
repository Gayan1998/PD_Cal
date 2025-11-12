-- Pressure Drop Calculator Database Schema
-- Purple Engineering
-- MySQL Database

DROP DATABASE IF EXISTS pressure_drop_calculator;
CREATE DATABASE pressure_drop_calculator CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pressure_drop_calculator;

-- Users Table
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'user') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Strainer Types Table
CREATE TABLE strainer_types (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    image_url VARCHAR(255),
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Strainers Table
CREATE TABLE strainers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    strainer_type_id INT NOT NULL,
    model VARCHAR(100) NOT NULL,
    manufacturer VARCHAR(100),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (strainer_type_id) REFERENCES strainer_types(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Strainer Sizes Table
CREATE TABLE strainer_sizes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    strainer_id INT NOT NULL,
    size VARCHAR(50) NOT NULL,
    size_value DECIMAL(10,4) NOT NULL,
    size_unit VARCHAR(20) NOT NULL,
    flow_coefficient DECIMAL(10,4) NOT NULL,
    max_flow_rate DECIMAL(10,2),
    max_pressure DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (strainer_id) REFERENCES strainers(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Screen Types Table
CREATE TABLE screen_types (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    mesh_number INT NOT NULL,
    correction_factor DECIMAL(10,4) NOT NULL,
    description TEXT,
    micron_rating INT,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Settings Table
CREATE TABLE settings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Calculation History Table (Optional)
CREATE TABLE calculation_history (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    strainer_type_id INT,
    strainer_id INT,
    strainer_size_id INT,
    screen_type_id INT,
    flow_rate DECIMAL(10,2) NOT NULL,
    flow_rate_unit VARCHAR(20) NOT NULL,
    specific_gravity DECIMAL(10,4) DEFAULT 1.0000,
    calculated_pressure_drop DECIMAL(10,4) NOT NULL,
    pressure_unit VARCHAR(20) NOT NULL,
    is_critical BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (strainer_type_id) REFERENCES strainer_types(id) ON DELETE SET NULL,
    FOREIGN KEY (strainer_id) REFERENCES strainers(id) ON DELETE SET NULL,
    FOREIGN KEY (strainer_size_id) REFERENCES strainer_sizes(id) ON DELETE SET NULL,
    FOREIGN KEY (screen_type_id) REFERENCES screen_types(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- Create indexes for better performance
CREATE INDEX idx_strainers_type ON strainers(strainer_type_id);
CREATE INDEX idx_strainer_sizes_strainer ON strainer_sizes(strainer_id);
CREATE INDEX idx_calculation_history_user ON calculation_history(user_id);
CREATE INDEX idx_calculation_history_created ON calculation_history(created_at);
