-- Schema BeautyStudio, Etapa 11
-- Rulează automat la prima pornire a containerului de MariaDB
-- (montat în /docker-entrypoint-initdb.d prin docker-compose.yml)

SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS beautystudio
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE beautystudio;

DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
                       id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
                       nume VARCHAR(100) NOT NULL,
                       email VARCHAR(255) NOT NULL UNIQUE,
                       parola_hash VARCHAR(255) NOT NULL,
                       created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
                            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
                            name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE products (
                          id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
                          user_id INT UNSIGNED NOT NULL,
                          category_id INT UNSIGNED NULL,
                          product_name VARCHAR(80) NOT NULL,
                          in_stock BOOLEAN NOT NULL DEFAULT TRUE,
                          is_wishlist BOOLEAN NOT NULL DEFAULT FALSE,
                          routine_slot ENUM('None', 'AM', 'PM', 'Both', 'Weekly') NOT NULL DEFAULT 'None',
                          target_area ENUM('Face', 'Eyes', 'Hair', 'Body') NOT NULL DEFAULT 'Face',
                          created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                          CONSTRAINT fk_products_user
                              FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
                          CONSTRAINT fk_products_category
                              FOREIGN KEY (category_id) REFERENCES categories (id) ON DELETE SET NULL,
                          INDEX idx_products_user (user_id)
);

-- Date inițiale
INSERT INTO categories (id, name)
VALUES(1, 'Makeup'),
      (2, 'Skincare'),
      (3, 'Haircare'),
      (4, 'Bodycare');

-- Utilizatori demo, parola pentru amândoi: parola123 (hash bcrypt, cost 10)
INSERT INTO users (id, nume, email, parola_hash)
VALUES
    (1, 'Ioana', 'ioana@beautystudio.local', '$2b$10$UFdWtQlMCOjJyar1OIPZheiNqH04sB8136/o/qVm9Q8pt9IKF4AOy'),
    (2, 'Elena', 'elena@beautystudio.local', '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC');

-- Produse separate pe utilizatori pentru demonstrarea izolării datelor
INSERT INTO products (user_id, category_id, product_name, in_stock, is_wishlist, routine_slot, target_area)
VALUES
    (1, 1, 'MAC Glow Play Blush', TRUE, FALSE, 'AM', 'Face'),
    (1, 3, 'Kerastase Nutritive Mask', TRUE, FALSE, 'Weekly', 'Hair'),
    (1, 2, 'CeraVe Foaming Cleanser', TRUE, FALSE, 'Both', 'Face'),
    (1, 2, 'Laneige Lip Sleeping Mask', TRUE, FALSE, 'PM', 'Face'),
    (2, 1, 'NYX Ultimate Shadow Palette', FALSE, TRUE, 'None', 'Eyes'),
    (2, 4, 'Sol de Janeiro Body Lotion', FALSE, TRUE, 'PM', 'Body');