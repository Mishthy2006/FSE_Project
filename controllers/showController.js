const db = require("../config/db");

exports.createShow = (req, res) => {
  const { movie_id, show_time } = req.body;

  db.query(
    "INSERT INTO shows (movie_id, show_time) VALUES (?, ?)",
    [movie_id, show_time],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("Show created");
    }
  );
};

exports.getShows = (req, res) => {
  const { movie_id } = req.params;

  db.query(
    "SELECT * FROM shows WHERE movie_id = ?",
    [movie_id],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json(result);
    }
  );
};
