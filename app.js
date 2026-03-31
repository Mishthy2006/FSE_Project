const express = require("express");
const app = express();

app.use(express.json());

const movieRoutes = require("./routes/movieRoutes");
const showRoutes = require("./routes/showRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

app.use("/movies", movieRoutes);
app.use("/shows", showRoutes);
app.use("/bookings", bookingRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
