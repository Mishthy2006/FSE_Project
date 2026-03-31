const express = require("express");
const router = express.Router();
const { createShow, getShows } = require("../controllers/showController");

router.post("/", createShow);
router.get("/:movie_id", getShows);

module.exports = router;
