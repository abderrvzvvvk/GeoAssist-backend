
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const errorHandler = require("./middlewares/errorHandler")
const authRoutes = require("./routes/auth.routes");
const secteurRoutes = require("./routes/secteur.routes");
const siteRoutes = require("./routes/site.routes");
const interventionRoutes = require("./routes/intervention.routes");
const technicienRoutes = require("./routes/technicien.routes");
const statisticsRoutes = require("./routes/statistics.routes");

const app = express();

// Middlewares
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true,
}));

app.use(express.json());
app.use(cookieParser());

// Test route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "GeoAssist API is running",
  });
});

// Auth routes
app.use("/api/auth", authRoutes);

// secteur route
app.use("/api/secteurs", secteurRoutes);

// site route
app.use("/api/sites", siteRoutes);

// intervention route
app.use("/api/interventions", interventionRoutes);

// route technicien
app.use("/api/techniciens", technicienRoutes);

// statistics route
app.use("/api/statistiques", statisticsRoutes);

// Global Error Handler
app.use(errorHandler);

module.exports = app;
