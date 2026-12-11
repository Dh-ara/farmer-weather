require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

connectDB();
const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  process.env.CLIENT_URL && process.env.CLIENT_URL.replace(/\/$/, ""),
].filter(Boolean);

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.get("/", (req, res) => res.send("API running"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/profile", require("./routes/profileRoutes"));
app.use("/api/weather", require("./routes/weatherRoutes"));
app.use("/api/saved-dates", require("./routes/savedDateRoutes"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server on port ${PORT}`));