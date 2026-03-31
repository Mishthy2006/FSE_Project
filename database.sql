Drop database if exists movie_booking;
create DATABASE movie_booking;
USE movie_booking;

-- USERS
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100)
);

-- MOVIES
CREATE TABLE movies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(100),
  duration INT,
  genre VARCHAR(50)
);

-- SHOWS
CREATE TABLE shows (
  id INT AUTO_INCREMENT PRIMARY KEY,
  movie_id INT,
  show_time DATETIME,
  FOREIGN KEY (movie_id) REFERENCES movies(id)
);

-- SEATS
CREATE TABLE seats (
  id INT AUTO_INCREMENT PRIMARY KEY,
  show_id INT,
  seat_number VARCHAR(10),
  is_booked BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (show_id) REFERENCES shows(id)
);

-- BOOKINGS
CREATE TABLE bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  show_id INT,
  total_price INT,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (show_id) REFERENCES shows(id)
);

select * from movies;
select * from shows;
SELECT * FROM seats;
select * from bookings;

INSERT INTO users (name, email) VALUES ('Mish', 'mish@example.com');
INSERT INTO seats (show_id, seat_number) VALUES
(1, 'A1'),
(1, 'A2'),
(1, 'A3'),
(1, 'A4');