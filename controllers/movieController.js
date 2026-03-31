const db = require("../config/db");

exports.getMovies = (req, res) => {
  db.query("SELECT * FROM movies", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
};

exports.addMovie = (req, res) => {
  const { title, duration, genre } = req.body;
  db.query(
    "INSERT INTO movies (title, duration, genre) VALUES (?, ?, ?)",
    [title, duration, genre],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("Movie added");
    }
  );
};
