const db = require("../config/db");

exports.bookSeats = (req, res) => {
  const { user_id, show_id, seats } = req.body;

  db.query(
    "SELECT * FROM seats WHERE id IN (?) AND is_booked = false",
    [seats],
    (err, results) => {
      if (results.length !== seats.length) {
        return res.status(400).send("Some seats already booked");
      }

      db.query(
        "INSERT INTO bookings (user_id, show_id, total_price) VALUES (?, ?, ?)",
        [user_id, show_id, seats.length * 200],
        (err, bookingResult) => {
          const bookingId = bookingResult.insertId;

          db.query(
            "UPDATE seats SET is_booked = true WHERE id IN (?)",
            [seats]
          );

          res.send("Booking successful");
        }
      );
    }
  );
};
