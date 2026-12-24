require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

app.use(cors());          // lets the React app (another port) call this API
app.use(express.json());  // fills req.body from JSON

app.get("/", (req, res) => res.send("Campus Event API is running"));
app.use("/api/events", require("./routes/event.routes"));
app.use("/api/registrations", require("./routes/registration.routes"));

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
