CREATE DATABASE hotel_db;

USE hotel_db;

CREATE TABLE rooms (
    id INT AUTO_INCREMENT PRIMARY KEY,
    room_number INT NOT NULL,
    room_type VARCHAR(50),
    price DECIMAL(10,2),
    status VARCHAR(20) DEFAULT 'Available'
);

INSERT INTO rooms (room_number, room_type, price, status)
VALUES
(101, 'Single', 1500, 'Available'),
(102, 'Double', 2500, 'Available'),
(103, 'Deluxe', 3500, 'Available');

SELECT * FROM rooms;