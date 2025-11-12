-- Sample Data for Pressure Drop Calculator
-- Purple Engineering
-- Run after schema.sql

USE pressure_drop_calculator;

-- Users
-- Default admin user: username=admin, password=admin123
INSERT INTO users (username, password, role) VALUES 
('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin'),
('user', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user');
-- Password for both: password

-- Strainer Types
INSERT INTO strainer_types (name, description, display_order) VALUES 
('Y-Strainer', 'Y-shaped strainer for inline pipeline protection. Compact design ideal for horizontal and vertical installation.', 1),
('Basket Strainer', 'Large capacity basket-style strainer with easy maintenance access. Perfect for high flow applications.', 2),
('Duplex Strainer', 'Continuous flow duplex strainer system allowing uninterrupted operation during maintenance.', 3),
('Temporary Strainer', 'Temporary cone-style strainer for system start-up and commissioning applications.', 4);

-- Strainers for Y-Strainer Type (ID=1)
INSERT INTO strainers (strainer_type_id, model, manufacturer, description) VALUES 
(1, 'YS-DI-150', 'Purple Engineering', 'Ductile Iron Y-Strainer, 150 PSI rated for general service'),
(1, 'YS-SS-300', 'Purple Engineering', 'Stainless Steel 316 Y-Strainer, 300 PSI rated for corrosive applications'),
(1, 'YS-CS-600', 'Purple Engineering', 'Carbon Steel Y-Strainer, 600 PSI rated for high pressure service');

-- Strainers for Basket Strainer Type (ID=2)
INSERT INTO strainers (strainer_type_id, model, manufacturer, description) VALUES 
(2, 'BSK-100-STD', 'Purple Engineering', 'Standard Basket Strainer, 150 PSI cast iron construction'),
(2, 'BSK-200-HD', 'Purple Engineering', 'Heavy Duty Basket Strainer, 300 PSI carbon steel construction'),
(2, 'BSK-300-SS', 'Purple Engineering', 'Stainless Steel Basket Strainer, 300 PSI corrosion resistant');

-- Strainers for Duplex Strainer Type (ID=3)
INSERT INTO strainers (strainer_type_id, model, manufacturer, description) VALUES 
(3, 'DPX-300-STD', 'Purple Engineering', 'Standard Duplex Strainer System with manual changeover'),
(3, 'DPX-400-AUTO', 'Purple Engineering', 'Automatic Duplex Strainer System with differential pressure switch');

-- Strainers for Temporary Strainer Type (ID=4)
INSERT INTO strainers (strainer_type_id, model, manufacturer, description) VALUES 
(4, 'TMP-CONE-150', 'Purple Engineering', 'Temporary Cone Strainer for pipeline commissioning'),
(4, 'TMP-CONE-300', 'Purple Engineering', 'Heavy Duty Temporary Cone Strainer for high flow start-up');

-- Strainer Sizes for YS-DI-150 (Strainer ID=1)
INSERT INTO strainer_sizes (strainer_id, size, size_value, size_unit, flow_coefficient, max_flow_rate, max_pressure) VALUES 
(1, '1/4" (8 mm)', 0.25, 'inches', 2.0, 50, 150),
(1, '1/2" (12 mm)', 0.5, 'inches', 5.5, 100, 150),
(1, '3/4" (20 mm)', 0.75, 'inches', 8.5, 150, 150),
(1, '1" (25 mm)', 1.0, 'inches', 12.0, 200, 150),
(1, '1-1/2" (40 mm)', 1.5, 'inches', 22.0, 350, 150),
(1, '2" (50 mm)', 2.0, 'inches', 38.0, 500, 150),
(1, '3" (80 mm)', 3.0, 'inches', 75.0, 850, 150),
(1, '4" (100 mm)', 4.0, 'inches', 125.0, 1200, 150);

-- Strainer Sizes for YS-SS-300 (Strainer ID=2)
INSERT INTO strainer_sizes (strainer_id, size, size_value, size_unit, flow_coefficient, max_flow_rate, max_pressure) VALUES 
(2, '1/2" (12 mm)', 0.5, 'inches', 5.8, 110, 300),
(2, '3/4" (20 mm)', 0.75, 'inches', 9.0, 160, 300),
(2, '1" (25 mm)', 1.0, 'inches', 12.5, 210, 300),
(2, '1-1/2" (40 mm)', 1.5, 'inches', 23.0, 360, 300),
(2, '2" (50 mm)', 2.0, 'inches', 40.0, 520, 300),
(2, '3" (80 mm)', 3.0, 'inches', 78.0, 880, 300),
(2, '4" (100 mm)', 4.0, 'inches', 130.0, 1250, 300);

-- Strainer Sizes for YS-CS-600 (Strainer ID=3)
INSERT INTO strainer_sizes (strainer_id, size, size_value, size_unit, flow_coefficient, max_flow_rate, max_pressure) VALUES 
(3, '1" (25 mm)', 1.0, 'inches', 11.5, 190, 600),
(3, '1-1/2" (40 mm)', 1.5, 'inches', 21.0, 340, 600),
(3, '2" (50 mm)', 2.0, 'inches', 36.0, 480, 600),
(3, '3" (80 mm)', 3.0, 'inches', 72.0, 820, 600),
(3, '4" (100 mm)', 4.0, 'inches', 120.0, 1150, 600);

-- Strainer Sizes for BSK-100-STD (Strainer ID=4)
INSERT INTO strainer_sizes (strainer_id, size, size_value, size_unit, flow_coefficient, max_flow_rate, max_pressure) VALUES 
(4, '2" (50 mm)', 2.0, 'inches', 55.0, 650, 150),
(4, '3" (80 mm)', 3.0, 'inches', 110.0, 1100, 150),
(4, '4" (100 mm)', 4.0, 'inches', 180.0, 1600, 150),
(4, '6" (150 mm)', 6.0, 'inches', 360.0, 2800, 150),
(4, '8" (200 mm)', 8.0, 'inches', 600.0, 4200, 150);

-- Strainer Sizes for BSK-200-HD (Strainer ID=5)
INSERT INTO strainer_sizes (strainer_id, size, size_value, size_unit, flow_coefficient, max_flow_rate, max_pressure) VALUES 
(5, '2" (50 mm)', 2.0, 'inches', 58.0, 680, 300),
(5, '3" (80 mm)', 3.0, 'inches', 115.0, 1150, 300),
(5, '4" (100 mm)', 4.0, 'inches', 190.0, 1680, 300),
(5, '6" (150 mm)', 6.0, 'inches', 380.0, 2950, 300),
(5, '8" (200 mm)', 8.0, 'inches', 630.0, 4500, 300),
(5, '10" (250 mm)', 10.0, 'inches', 950.0, 6200, 300);

-- Strainer Sizes for BSK-300-SS (Strainer ID=6)
INSERT INTO strainer_sizes (strainer_id, size, size_value, size_unit, flow_coefficient, max_flow_rate, max_pressure) VALUES 
(6, '2" (50 mm)', 2.0, 'inches', 56.0, 670, 300),
(6, '3" (80 mm)', 3.0, 'inches', 112.0, 1120, 300),
(6, '4" (100 mm)', 4.0, 'inches', 185.0, 1650, 300),
(6, '6" (150 mm)', 6.0, 'inches', 370.0, 2900, 300),
(6, '8" (200 mm)', 8.0, 'inches', 620.0, 4400, 300);

-- Strainer Sizes for DPX-300-STD (Strainer ID=7)
INSERT INTO strainer_sizes (strainer_id, size, size_value, size_unit, flow_coefficient, max_flow_rate, max_pressure) VALUES 
(7, '2" (50 mm)', 2.0, 'inches', 60.0, 700, 300),
(7, '3" (80 mm)', 3.0, 'inches', 120.0, 1200, 300),
(7, '4" (100 mm)', 4.0, 'inches', 200.0, 1750, 300),
(7, '6" (150 mm)', 6.0, 'inches', 400.0, 3100, 300),
(7, '8" (200 mm)', 8.0, 'inches', 670.0, 4700, 300);

-- Strainer Sizes for DPX-400-AUTO (Strainer ID=8)
INSERT INTO strainer_sizes (strainer_id, size, size_value, size_unit, flow_coefficient, max_flow_rate, max_pressure) VALUES 
(8, '3" (80 mm)', 3.0, 'inches', 125.0, 1250, 400),
(8, '4" (100 mm)', 4.0, 'inches', 210.0, 1850, 400),
(8, '6" (150 mm)', 6.0, 'inches', 420.0, 3300, 400),
(8, '8" (200 mm)', 8.0, 'inches', 700.0, 5000, 400),
(8, '10" (250 mm)', 10.0, 'inches', 1050.0, 6800, 400);

-- Strainer Sizes for TMP-CONE-150 (Strainer ID=9)
INSERT INTO strainer_sizes (strainer_id, size, size_value, size_unit, flow_coefficient, max_flow_rate, max_pressure) VALUES 
(9, '4" (100 mm)', 4.0, 'inches', 150.0, 1400, 150),
(9, '6" (150 mm)', 6.0, 'inches', 320.0, 2600, 150),
(9, '8" (200 mm)', 8.0, 'inches', 550.0, 4000, 150),
(9, '10" (250 mm)', 10.0, 'inches', 850.0, 5800, 150);

-- Strainer Sizes for TMP-CONE-300 (Strainer ID=10)
INSERT INTO strainer_sizes (strainer_id, size, size_value, size_unit, flow_coefficient, max_flow_rate, max_pressure) VALUES 
(10, '6" (150 mm)', 6.0, 'inches', 340.0, 2750, 300),
(10, '8" (200 mm)', 8.0, 'inches', 580.0, 4250, 300),
(10, '10" (250 mm)', 10.0, 'inches', 900.0, 6200, 300),
(10, '12" (300 mm)', 12.0, 'inches', 1300.0, 8500, 300);

-- Screen Types
INSERT INTO screen_types (name, mesh_number, correction_factor, micron_rating, description, display_order) VALUES 
('20 Mesh Perforated', 20, 1.05, 841, 'Coarse filtration for large debris removal', 1),
('40 Mesh Perforated', 40, 1.25, 400, 'Medium filtration for general purpose applications', 2),
('60 Mesh Perforated', 60, 1.45, 250, 'Fine filtration for sand and particulate removal', 3),
('100 Mesh Perforated', 100, 1.80, 149, 'Very fine filtration for critical applications', 4),
('200 Mesh Perforated', 200, 2.15, 74, 'Ultra-fine filtration for precision equipment protection', 5),
('300 Mesh Perforated', 300, 2.35, 53, 'Extra-fine filtration for pharmaceutical and food service', 6);

-- Settings
INSERT INTO settings (setting_key, setting_value) VALUES 
('critical_threshold', '25'),
('default_specific_gravity', '1.0'),
('flow_rate_unit', 'gpm'),
('pressure_unit', 'psi'),
('company_name', 'Purple Engineering'),
('company_tagline', 'Excellence in Filtration Solutions');
